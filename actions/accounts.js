"use server";
import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

const serializeTransaction = (obj) => {
    const serialized = { ...obj };
    if (obj.balance) serialized.balance = obj.balance.toNumber();
    if (obj.amount) serialized.amount = obj.amount.toNumber();
    return serialized;
};

export async function updateDefaultAccount(accountId) { 
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({ where: { clerkUserId: userId } });
        if (!user) throw new Error("User not found");

        await db.account.updateMany({
            where: { userId: user.id, isDefault: true },
            data: { isDefault: false },
        });

        const account = await db.account.update({
            where: { id: accountId, userId: user.id }, 
            data: { isDefault: true },
        });

        revalidatePath("/dashboard");
        return { success: true, data: serializeTransaction(account) };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

export async function  getAccountWithTransactions(accountId) {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({ where: { clerkUserId: userId } });
    if (!user) throw new Error("User not found");

    const account = await db.account.findUnique({
        where: { id: accountId, userId: user.id },
        include: {
            transactions: { orderBy: { date: "desc" } },
            _count: { select: { transactions: true } },
        },
    });

    if (!account) return null;
    return {
        ...serializeTransaction(account),
        transactions: account.transactions.map(serializeTransaction),
    };
}

export async function bulkDeleteTransactions(transactionIds) {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({ where: { clerkUserId: userId } });
        if (!user) throw new Error("User not found");

        const transactions = await db.transaction.findMany({
            where: { id: { in: transactionIds }, userId: user.id },
        });

        const accountBalanceChange = transactions.reduce((acc, txn) => { // ✅ fixed shadowing
            const change = txn.type === "EXPENSE" ? txn.amount : -txn.amount;
            acc[txn.accountId] = (acc[txn.accountId] || 0) + change;
            return acc;
        }, {});

        // Delete transactions and update account balances in one transaction
        await db.$transaction(async (tx) => {
            await tx.transaction.deleteMany({
                where: { id: { in: transactionIds }, userId: user.id },
            });

            for (const [accountId, balanceChange] of Object.entries(accountBalanceChange)) {
                await tx.account.update({
                    where: { id: accountId },
                    data: { balance: { increment: balanceChange } },
                });
            }
        });

        revalidatePath("/account/[id]");
        revalidatePath("/dashboard/[id]");
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}
