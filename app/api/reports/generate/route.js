 import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { renderToStream } from "@react-pdf/renderer";

import { startOfDay, subDays, endOfDay } from "date-fns";
import { FullReport } from "@/components/reports/FullReport";

const DATE_RANGES_MAP = {
  ALL: { label: "All Time", days: null },
  "7D": { label: "Last 7 Days", days: 7 },
  "1M": { label: "Last Month", days: 30 },
  "3M": { label: "Last 3 Months", days: 90 },
  "6M": { label: "Last 6 Months", days: 180 },
};

// --- (NEW) Helper to get just the Report Type string ---
function getReportTypeLabel(filters) {
  const parts = [];
  if (filters.type) {
    parts.push(
      filters.type.charAt(0) + filters.type.slice(1).toLowerCase()
    );
  }
  if (filters.search) {
    parts.push(`"${filters.search}"`);
  }
  if (filters.recurring) {
    parts.push(
      filters.recurring === "recurring" ? "Recurring" : "Non-Recurring"
    );
  }

  if (parts.length > 0) {
    return parts.join(" & ") + " Report";
  }
  return "Full Report";
}

// --- (NEW) Helper to get just the Time Period string ---
function getTimePeriodLabel(filters) {
  if (filters.dateRange && filters.dateRange !== "ALL") {
    const label = DATE_RANGES_MAP[filters.dateRange]?.label;
    if (label) return label;
  }
  return "All Time";
}

// --- Helper to create a safe file name ---
const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");

const serialize = (obj) => {
  return JSON.parse(
    JSON.stringify(obj, (key, value) =>
      typeof value === "bigint"
        ? value.toString()
        : typeof value === "object" &&
          value !== null &&
          value.type === "BigInt"
        ? value.value.toString()
        : value
    )
  );
};

export async function GET(request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });
    if (!user) {
      return new NextResponse("User not found", { status: 404 });
    }

    const { searchParams } = new URL(request.url);
    const accountId = searchParams.get("accountId");
    const filters = {
      search: searchParams.get("search") || "",
      type: searchParams.get("type") || "",
      recurring: searchParams.get("recurring") || "",
      dateRange: searchParams.get("dateRange") || "ALL",
    };

    if (!accountId) {
      return new NextResponse("Account ID is required", { status: 400 });
    }

    const account = await db.account.findFirst({
      where: { id: accountId, userId: user.id },
    });
    if (!account) {
      return new NextResponse("Account not found", { status: 404 });
    }

    // --- Build Prisma Query ---
    const dateRangeFilter = DATE_RANGES_MAP[filters.dateRange];
    const dateQuery =
      dateRangeFilter && dateRangeFilter.days
        ? {
            gte: startOfDay(subDays(new Date(), dateRangeFilter.days)),
            lte: endOfDay(new Date()),
          }
        : undefined;

    const whereClause = {
      userId: user.id,
      accountId: accountId,
      date: dateQuery,
      type: filters.type ? filters.type : undefined,
      description: filters.search
        ? { contains: filters.search, mode: "insensitive" }
        : undefined,
      isRecurring:
        filters.recurring === "recurring"
          ? true
          : filters.recurring === "non-recurring"
          ? false
          : undefined,
    };

    const transactions = await db.transaction.findMany({
      where: whereClause,
      orderBy: { date: "desc" },
    });

    const budget = await db.budget.findFirst({
      where: { userId: user.id },
    });

    let totalIncome = 0;
    let totalExpense = 0;
    transactions.forEach((tx) => {
      if (tx.type === "INCOME") {
        totalIncome += tx.amount.toNumber();
      } else {
        totalExpense += tx.amount.toNumber();
      }
    });

    const summary = {
      currentBalance: account.balance.toNumber(),
      budgetAmount: budget ? budget.amount.toNumber() : 0,
      totalIncome,
      totalExpense,
      netFlow: totalIncome - totalExpense,
    };

    const slogan = "Smarter finances, organized life.";
    const generatedAt = new Date().toLocaleString("en-IN", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });

    // --- (UPDATED) Generate Separate Labels ---
    const reportTypeLabel = getReportTypeLabel(filters);
    const timePeriodLabel = getTimePeriodLabel(filters);
    
    const holderName =
      user.firstName || user.emailAddresses?.[0]?.emailAddress || "Report User";

    // Create dynamic filename
    const fileName = `${slugify(reportTypeLabel)}-${slugify(timePeriodLabel)}-${accountId}.pdf`;

    const reportData = {
      account: {
        ...serialize(account),
        balance: account.balance.toNumber(),
        holderName: holderName,
      },
      transactions: transactions.map((tx) => ({
        ...serialize(tx),
        amount: tx.amount.toNumber(),
      })),
      summary,
      // Pass separate props instead of one combined string
      reportTypeLabel, 
      timePeriodLabel,
      generatedAt,
      slogan,
    };

    const stream = await renderToStream(<FullReport {...reportData} />);

    return new NextResponse(stream, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    });
  } catch (error) {
    console.error("Error generating report:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}