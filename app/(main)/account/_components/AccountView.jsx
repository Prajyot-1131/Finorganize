 "use client";
import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { endOfDay, startOfDay, subDays } from "date-fns";
// This hook path might be different for you, e.g., "@/hooks/use-fetch"
// Please double-check this import path to match your project structure.
import useFetch from "../../../../hooks/use-fetch";
import { bulkDeleteTransactions } from "@/actions/accounts";
import { toast } from "sonner";
import { BarLoader } from "react-spinners";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, Trash, X } from "lucide-react";
import TransactionTable from "./transaction-table";

import AccountChart from "./account-chart";
import { ReportButton } from "./Report-Button";

// --- Date Range Constants ---
const DATE_RANGES = {
  ALL: { label: "All Time", days: null },
  "7D": { label: "Last 7 Days", days: 7 },
  "1M": { label: "Last Month", days: 30 },
  "3M": { label: "Last 3 Months", days: 90 },
  "6M": { label: "Last 6 Months", days: 180 },
};

// This new component wraps the chart, filters, button, and table
export function AccountView({ account, transactions }) {
  const router = useRouter();
  const [seletedIds, setSelectedIds] = useState([]);
  const [sortConfig, setSortConfig] = useState({
    field: "date",
    direction: "desc",
  });
  // --- Filter States ---
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [recurringFilter, setRecurringFilter] = useState("");
  const [dateRange, setDateRange] = useState("ALL"); // New date range state
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const {
    loading: deleteLoading,
    fn: deletefn,
    data: deleted,
  } = useFetch(bulkDeleteTransactions);

  const filterAndSortedTransaction = useMemo(() => {
    let result = [...transactions];
    const now = new Date();

    // --- Apply Date Range Filter ---
    const range = DATE_RANGES[dateRange];
    if (range && range.days) {
      const startDate = startOfDay(subDays(now, range.days));
      result = result.filter(
        (t) => new Date(t.date) >= startDate && new Date(t.date) <= endOfDay(now)
      );
    }

    // Apply serach filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter((transaction) =>
        transaction.description?.toLowerCase().includes(searchLower)
      );
    }
    // apply recurring filter
    if (recurringFilter) {
      result = result.filter((transaction) => {
        if (recurringFilter === "recurring") {
          return transaction.isRecurring;
        }
        return !transaction.isRecurring;
      });
    }
    // apply type filter
    if (typeFilter) {
      result = result.filter((transaction) => transaction.type === typeFilter);
    }
    // apply sorting
    result.sort((a, b) => {
      let comparison = 0;
      switch (sortConfig.field) {
        case "date":
          comparison = new Date(a.date) - new Date(b.date);
          break;
        case "amount":
          comparison = a.amount - b.amount;
          break;
        case "category":
          comparison = a.category.localeCompare(b.category);
          break;
        default:
          comparison = 0;
      }
      return sortConfig.direction === "asc" ? comparison : -comparison;
    });
    return result;
  }, [
    transactions,
    searchTerm,
    typeFilter,
    recurringFilter,
    dateRange, // Add dateRange to dependency array
    sortConfig,
  ]);

  const handleSort = (field) => {
    setSortConfig((current) => ({
      field,
      direction:
        current.field === field && current.direction === "asc" ? "desc" : "asc",
    }));
  };

  const handleSelect = (id) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedIds((current) =>
      current.length === filterAndSortedTransaction.length
        ? []
        : filterAndSortedTransaction.map((t) => t.id)
    );
  };

  const handleBulkDelete = async () => {
    if (
      !window.confirm(
        `Are you sure you want to delete ${seletedIds.length} transaction(s)?`
      )
    ) {
      return;
    }
    deletefn(seletedIds);
  };

  useEffect(() => {
    if (deleted && !deleteLoading) {
      toast.success("Transaction(s) deleted successfully");
      setSelectedIds([]); // Clear selection after delete
      router.refresh(); // re-fetch data from server
    }
  }, [deleted, deleteLoading, router]);

  const handleClearFilter = () => {
    setSearchTerm("");
    setTypeFilter("");
    setRecurringFilter("");
    setDateRange("ALL"); // Reset date range
    setSelectedIds([]);
  };

  // Create a filter object to pass to the button
  const currentFilters = {
    search: searchTerm,
    type: typeFilter,
    recurring: recurringFilter,
    dateRange: dateRange, // Add date range to filters
  };

  const hasActiveFilters =
    searchTerm || typeFilter || recurringFilter || dateRange !== "ALL";

  return (
    <div className="space-y-8">
      {/* Chart Section - You might want to pass the filtered data here too */}
      <AccountChart transactions={filterAndSortedTransaction} />

      {/* FILTER BAR + REPORT BUTTON */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              className="pl-8"
              placeholder="Search Transaction..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Date Range Select */}
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-full sm:w-[150px]">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(DATE_RANGES).map(([key, { label }]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Type Select */}
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-[150px]">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              {/* <SelectItem value="">All Types</SelectItem>  <- THIS LINE WAS REMOVED */}
              <SelectItem value="INCOME">Income</SelectItem>
              <SelectItem value="EXPENSE">Expense</SelectItem>
            </SelectContent>
          </Select>

          {/* Recurring Select */}
          <Select
            value={recurringFilter}
            onValueChange={(value) => setRecurringFilter(value)}
          >
            <SelectTrigger className="w-full sm:w-[170px]">
              <SelectValue placeholder="All Transactions" />
            </SelectTrigger>
            <SelectContent>
              {/* <SelectItem value="">All Transactions</SelectItem> <- THIS LINE WAS REMOVED */}
              <SelectItem value="recurring">Recurring Only</SelectItem>
              <SelectItem value="non-recurring">Non-Recurring Only</SelectItem>
            </SelectContent>
          </Select>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="icon"
              onClick={handleClearFilter}
              title="Clear Filters"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Pass filters to the Report Button */}
        <ReportButton accountId={account.id} filters={currentFilters} />
      </div>

      {/* Bulk Delete Button */}
      {seletedIds.length > 0 && (
        <div className="flex items-center gap-2">
          <Button
            variant="destructive"
            size="sm"
            onClick={handleBulkDelete}
            disabled={deleteLoading}
          >
            <Trash className="h-4 w-4 mr-2" />
            Delete Selected ({seletedIds.length})
          </Button>
        </div>
      )}

      {/* Loading Bar for Deletion */}
      {deleteLoading && (
        <BarLoader className="mt-4" width={"100%"} color="#9333ea" />
      )}

      {/* TRANSACTION TABLE */}
      <TransactionTable
        transactions={filterAndSortedTransaction} // Pass filtered data down
        sortConfig={sortConfig}
        seletedIds={seletedIds}
        isClient={isClient}
        onSort={handleSort}
        onSelect={handleSelect}
        onSelectAll={handleSelectAll}
        onDelete={(id) => deletefn([id])} // Pass delete fn down
      />
    </div>
  );
}