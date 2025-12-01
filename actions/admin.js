 "use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
// import { sendEmail } from "./send-mail"; // Ensure this matches your actual file name (send-mail vs send-email)
// FIX: Import path updated as requested to point to the 'emails' folder
import IssueResolvedEmail from "@/emails/IssueResolvedEmail"; 
import { sendEmail } from "./send-email";

// --- 1. Security Check ---
async function checkAdmin() {
  const session = await auth();
  if (!session.userId) {
    // If user is not logged in, force sign-in (or redirect)
    redirect("/sign-in");
  }
  // Layout handles role check, but we assume auth here.
}

// --- 2. Serialization Utility (FINAL VERSION) ---
/**
 * Recursively converts Prisma Decimal/BigInt/Date objects into standard JS types.
 * @param {object | array} obj - The data structure from Prisma.
 * @returns {object | array} The serialized data structure.
 */
function serializeObject(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  // Handle Arrays recursively
  if (Array.isArray(obj)) {
    return obj.map(item => serializeObject(item));
  }

  const serialized = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];

      if (value instanceof Prisma.Decimal) {
        // Convert Decimal to number
        serialized[key] = value.toNumber(); 
      } else if (value instanceof Date) {
        // Convert Date to ISO string
        serialized[key] = value.toISOString();
      } else if (typeof value === 'bigint') {
        // Convert BigInt to string
        serialized[key] = value.toString();
      } else if (typeof value === 'object' && value !== null) {
        // Recurse into nested objects/arrays
        serialized[key] = serializeObject(value);
      } else {
        // Copy primitive values
        serialized[key] = value;
      }
    }
  }
  return serialized;
}


// --- 3. ADMIN DASHBOARD DATA ---

export async function getAdminDashboardData() {
  await checkAdmin(); 
  
  try {
    // Fetch core statistics
    const totalUsers = await db.user.count();
    const totalTransactions = await db.transaction.count();
    const totalAccounts = await db.account.count();

    // Calculate Total Volume
    const volumeResult = await db.transaction.aggregate({
      _sum: {
        amount: true,
      },
    });
    const totalVolume = volumeResult._sum.amount ? volumeResult._sum.amount.toNumber() : 0;

    // Account types breakdown
    const accountsByType = await db.account.groupBy({
      by: ['type'],
      _count: {
        type: true,
      },
    });

    // Suspicious Transactions (e.g., transactions > $5,000)
    const SUSPICIOUS_THRESHOLD = 5000;
    const suspiciousTransactions = await db.transaction.findMany({
      where: {
        amount: {
          // Use Prisma.Decimal directly for GTE filter
          gte: new Prisma.Decimal(SUSPICIOUS_THRESHOLD), 
        },
      },
      take: 10, // Limit to 10 recent flags
      orderBy: {
        amount: 'desc',
      },
      include: {
        user: { select: { name: true, email: true } },
        account: { select: { name: true } },
      },
    });

    const rawData = {
      totalUsers,
      totalTransactions,
      totalAccounts,
      totalVolume,
      accountsByType,
      suspiciousTransactions,
    };

    // FIX: Apply deep serialization before returning to Client Component
    return serializeObject(rawData);
    
  } catch (error) {
    console.error("Error fetching admin dashboard data:", error);
    // Return safe defaults/empty data on database failure
    return {
      totalUsers: 0,
      totalTransactions: 0,
      totalAccounts: 0,
      totalVolume: 0,
      accountsByType: [],
      suspiciousTransactions: [],
    };
  }
}

// --- 4. USER MANAGEMENT DATA ---

export async function getAllUsers() {
  await checkAdmin();
  
  try {
    // Get all users with associated account/transaction counts
    const users = await db.user.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        _count: {
          select: { transactions: true, accounts: true },
        },
        // Include all accounts to calculate combined balance
        accounts: { 
          select: { balance: true } 
        } 
      },
    });

    // Calculate combined balance for each user
    const usersWithBalance = users.map(user => {
      const totalBalance = user.accounts.reduce((sum, account) => {
        // Safely access balance, converting Decimal or fall back to 0
        const balanceValue = account.balance instanceof Prisma.Decimal 
                              ? account.balance.toNumber() 
                              : Number(account.balance || 0);
        return sum + balanceValue;
      }, 0);

      // Clean up temporary accounts array and add calculated balance
      const { accounts, ...rest } = user;
      return { ...rest, balance: totalBalance };
    });

    // FIX: Apply deep serialization before returning
    return serializeObject(usersWithBalance);
    
  } catch (error) {
    console.error("Error fetching all users:", error);
    return []; // Return empty array on failure
  }
}

// --- 5. USER DELETION ACTION ---

export async function deleteUserByAdmin(userId) {
  await checkAdmin();
  
  try {
    // 1. Delete data associated with the user in your database
    await db.$transaction(async (tx) => {
      // Delete all transactions first (due to foreign key constraint)
      await tx.transaction.deleteMany({
        where: { userId },
      });
      // Delete all accounts
      await tx.account.deleteMany({
        where: { userId },
      });
      // Delete the budget
      await tx.budget.deleteMany({
        where: { userId },
      });
      // Delete the user record
      await tx.user.delete({
        where: { id: userId },
      });
    });

    revalidatePath("/admin/users");

    return { success: true };
  } catch (error) {
    console.error("Error deleting user:", error);
    return { success: false, error: "Failed to delete user data." };
  }
}


// --- 6. CONTACT MESSAGE ACTIONS (NEW) ---

// New function to fetch all contact messages
export async function getAllContactMessages() {
    await checkAdmin();
    try {
        const messages = await db.contactMessage.findMany({
            orderBy: {
                createdAt: 'desc',
            },
        });
        
        // Use serialization to ensure dates are valid ISO strings
        return serializeObject(messages);
        
    } catch (error) {
        console.error("Error fetching contact messages:", error);
        return [];
    }
}

// UPDATED: New function to update message status and NOTIFY USER
export async function updateMessageStatus(messageId, newStatus) {
    await checkAdmin();
    try {
        // 1. Update the status in the database
        const updatedMessage = await db.contactMessage.update({
            where: { id: messageId },
            data: { status: newStatus },
        });

        // 2. If status is RESOLVED, send email notification
        if (newStatus === "RESOLVED") {
            const emailHtml = (
                <IssueResolvedEmail 
                    userName={updatedMessage.fullName} 
                    messageSnippet={updatedMessage.message.substring(0, 50)}
                />
            );

            await sendEmail(
                updatedMessage.email, // Correct argument: 'to'
                "Your Support Request is Resolved - Finorgenize", // Correct argument: 'subject'
                emailHtml // Correct argument: 'react' component
            );
        }

        revalidatePath("/admin/messages");
        return { success: true };
    } catch (error) {
        console.error("Error updating message status:", error);
        return { success: false, error: "Failed to update status." };
    }
}