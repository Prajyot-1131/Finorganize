"use server";
import aj from "@/lib/arcjet";
import { db } from "@/lib/prisma";
import { request } from "@arcjet/next";
import { auth } from "@clerk/nextjs/server";

import { revalidatePath } from "next/cache";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Helper to safely serialize amounts (Prisma Decimal -> number)
const serializeAmount = (obj) => ({
  ...obj,
  amount: obj?.amount?.toNumber ? obj.amount.toNumber() : obj.amount,
});

export async function createTransaction(data) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });
    if (!user) throw new Error("User not found");

    const account = await db.account.findUnique({
      where: { id: data.accountId },
    });
    if (!account) throw new Error("Account not found");

    const balanceChange = data.type === "EXPENSE" ? -data.amount : data.amount;
    const newBalance = account.balance.toNumber() + balanceChange;

    const transaction = await db.$transaction(async (tx) => {
      const newTransaction = await tx.transaction.create({
        data: {
          ...data,
          userId: user.id,
          nextRecurringDate:
            data.isRecurring && data.recurringInterval
              ? calculateNextRecurringDate(data.date, data.recurringInterval)
              : null,
        },
      });

      await tx.account.update({
        where: { id: data.accountId },
        data: { balance: newBalance },
      });

      return newTransaction;
    });

    revalidatePath("/dashboard");
    revalidatePath(`/account/${transaction.accountId}`);

    return { success: true, data: serializeAmount(transaction) };
  } catch (error) {
    throw new Error(error.message || "createTransaction failed");
  }
}

function calculateNextRecurringDate(startDate, interval) {
  const date = new Date(startDate);
  switch (interval) {
    case "DAILY":
      date.setDate(date.getDate() + 1);
      break;
    case "WEEKLY":
      date.setDate(date.getDate() + 7);
      break;
    case "MONTHLY":
      date.setMonth(date.getMonth() + 1);
      break;
    case "YEARLY":
      date.setFullYear(date.getFullYear() + 1);
      break;
  }
  return date;
}

// -------------------------------
// Helper: debug list models (server-only). Call this in a server route / script.
// -------------------------------
export async function debugListModels() {
  try {
    const models = await genAI.listModels();
    return models;
  } catch (err) {
    console.error("listModels failed:", err);
    throw err;
  }
}

// -------------------------------
// Scan Receipt (robust, updated for Gemini 2.x models)
// -------------------------------
export async function scanReceipt(file) {
  try {
    // ✅ Use the latest supported vision-capable model
    const modelName = process.env.GEMINI_MODEL_NAME || "gemini-2.5-flash";

    let model;
    try {
      model = genAI.getGenerativeModel({ model: modelName });
    } catch (err) {
      console.warn("getGenerativeModel threw:", err?.message ?? err);
      model = undefined;
    }

    if (!model) {
      let available = null;
      try {
        available = await genAI.listModels();
      } catch (listErr) {
        console.error("listModels failed while diagnosing model availability:", listErr);
      }
      console.error("Requested model unavailable:", { requested: modelName, available });
      throw new Error(
        `Model "${modelName}" is unavailable for your API key. Run debugListModels() (server-side) to inspect available models.`
      );
    }

    // Convert File -> base64
    let base64String;
    if (typeof file.arrayBuffer === "function") {
      const arrayBuffer = await file.arrayBuffer();
      base64String = Buffer.from(arrayBuffer).toString("base64");
    } else {
      throw new Error("file must be a File-like object with arrayBuffer()");
    }

    const prompt = `
Analyze this receipt image and extract the following information in JSON format:
- Total amount (number only)
- Date (ISO format)
- Description or items purchased
- Merchant/store name
- Suggested category (housing,transportation,groceries,utilities,entertainment,food,shopping,healthcare,education,personal,travel,insurance,gifts,bills,other-expense)

Respond with valid JSON only, following this exact structure:
{
  "amount": number,
  "date": "ISO date string",
  "description": "string",
  "merchantName": "string",
  "category": "string"
}

If not a receipt, return {}.
`;

    const contents = [
      {
        role: "user",
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: file.type || "image/jpeg",
              data: base64String,
            },
          },
        ],
      },
    ];

    const result = await model.generateContent({ contents });

    if (!result || !result.response) {
      const models = await genAI.listModels();
      throw new Error(
        `Model "${modelName}" returned no response. Check available models: ${JSON.stringify(models)}`
      );
    }

    const responseText = await result.response.text();
    const cleaned = responseText.replace(/```(?:json)?\n?/g, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (e) {
      console.error("JSON parse error:", e, "Raw:", cleaned);
      throw new Error("Gemini returned invalid JSON.");
    }

    if (!parsed || Object.keys(parsed).length === 0) {
      return null;
    }

    const amount = parsed.amount !== undefined ? Number(parsed.amount) : null;
    const date = parsed.date ? new Date(parsed.date) : null;

    return {
      amount,
      date,
      description: parsed.description ?? "",
      category: parsed.category ?? "other-expense",
      merchantName: parsed.merchantName ?? "",
    };
  } catch (error) {
    console.error("Error scanning receipt:", error);
    throw new Error(error?.message ?? "Failed to scan receipt");
  }
}

// -------------------------------
// Other transaction functions
// -------------------------------
export async function getTransaction(id) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });
  if (!user) throw new Error("User not found");

  const transaction = await db.transaction.findUnique({
    where: {
      id,
      userId: user.id,
    },
  });
  if (!transaction) throw new Error("Transaction not found");

  return serializeAmount(transaction);
}

export async function updateTransaction(id, data) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });
    if (!user) throw new Error("User not found");

    const originalTransaction = await db.transaction.findUnique({
      where: {
        id,
        userId: user.id,
      },
      include: {
        account: true,
      },
    });
    if (!originalTransaction) throw new Error("Transaction not found");

    const oldBalanceChange =
      originalTransaction.type === "EXPENSE"
        ? -originalTransaction.amount.toNumber()
        : originalTransaction.amount.toNumber();

    const newBalanceChange = data.type === "EXPENSE" ? -data.amount : data.amount;

    const netBalanceChange = newBalanceChange - oldBalanceChange;

    const transaction = await db.$transaction(async (tx) => {
      const updated = await tx.transaction.update({
        where: {
          id,
          userId: user.id,
        },
        data: {
          ...data,
          nextRecurringDate:
            data.isRecurring && data.recurringInterval
              ? calculateNextRecurringDate(data.date, data.recurringInterval)
              : null,
        },
      });

      await tx.account.update({
        where: { id: data.accountId },
        data: {
          balance: {
            increment: netBalanceChange,
          },
        },
      });

      return updated;
    });

    revalidatePath("/dashboard");
    revalidatePath(`/account/${data.accountId}`);

    return { success: true, data: serializeAmount(transaction) };
  } catch (error) {
    throw new Error(error.message || "updateTransaction failed");
  }
}
