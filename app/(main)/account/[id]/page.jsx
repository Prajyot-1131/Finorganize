import { Suspense } from "react";
import { BarLoader } from "react-spinners";
import { notFound } from "next/navigation";
import { getAccountWithTransactions } from "@/actions/accounts";
// --- 1. IMPORT THE NEW WRAPPER COMPONENT ---
import { AccountView } from "../_components/AccountView";

export default async function AccountPage({ params }) {
  const accountData = await getAccountWithTransactions(params.id);

  if (!accountData) {
    notFound();
  }

  const { transactions, ...account } = accountData;

  return (
    <div className="space-y-8 px-5">
      <div className="flex flex-wrap gap-4 items-end justify-between">
        <div>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight gradient-title capitalize">
            {account.name}
          </h1>
          <p className="text-muted-foreground">
            {account.type.charAt(0) + account.type.slice(1).toLowerCase()}{" "}
            Account
          </p>
        </div>

        <div className="flex flex-col items-end gap-2 pb-2">
          <div className="text-right">
            <div className="text-xl sm:text-2xl font-bold">
              ₹{parseFloat(account.balance).toFixed(2)}
            </div>
            <p className="text-sm text-muted-foreground">
              {account._count.transactions} Transactions
            </p>
          </div>
          {/* The button is now inside AccountView */}
        </div>
      </div>

      {/* --- 2. RENDER THE NEW WRAPPER --- */}
      {/* This Suspense now wraps the single component */}
      <Suspense
        fallback={<BarLoader className="mt-4" width={"100%"} color="#9333ea" />}
      >
        <AccountView account={account} transactions={transactions} />
      </Suspense>

      {/* The Chart and Table are now inside AccountView, so these are removed */}
    </div>
  );
} 