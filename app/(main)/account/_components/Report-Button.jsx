"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function ReportButton({ accountId, filters }) {
  const [loading, setLoading] = useState(false);

  // --- (NEW) Helper function to parse filename from header ---
  const getFileNameFromHeader = (header) => {
    if (!header) return null;
    const match = header.match(/filename="?([^"]+)"?/);
    return match ? match[1] : null;
  };

  const handleClick = async () => {
    setLoading(true);
    try {
      // --- Create URL Search Params from filters ---
      const params = new URLSearchParams();
      params.append("accountId", accountId);

      if (filters.type) {
        params.append("type", filters.type);
      }
      if (filters.search) {
        params.append("search", filters.search);
      }
      if (filters.recurring) {
        params.append("recurring", filters.recurring);
      }
      // --- Add the new dateRange filter ---
      if (filters.dateRange) {
        params.append("dateRange", filters.dateRange);
      }

      // Fetch from the API route with the filters
      const response = await fetch(`/api/reports/generate?${params.toString()}`);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to generate report.");
      }

      // --- (UPDATED) Download Logic ---

      // 1. Get filename from server's response header
      const disposition = response.headers.get("Content-Disposition");
      const filename =
        getFileNameFromHeader(disposition) || // Try to get from header
        `finorgenize-report-${accountId}.pdf`; // Fallback name

      // 2. Create a blob from the PDF stream
      const blob = await response.blob();
      // Create a URL for the blob
      const url = window.URL.createObjectURL(blob);
      // Create a temporary link to trigger the download
      const a = document.createElement("a");
      a.href = url;
      a.download = filename; // <-- Use the new dynamic filename
      document.body.appendChild(a);
      a.click();

      // 3. Clean up
      a.remove();
      window.URL.revokeObjectURL(url);

      toast.success("Report download started!");
    } catch (error) {
      console.error("Report generation failed:", error);
      toast.error(`Could not generate report: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button onClick={handleClick} disabled={loading}>
      {loading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Download className="mr-2 h-4 w-4" />
      )}
      Generate Report
    </Button>
  );
}