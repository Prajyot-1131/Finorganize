"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";

// Helper function to parse filename from header
const getFileNameFromHeader = (header) => {
    if (!header) return null;
    const match = header.match(/filename="?([^"]+)"?/);
    return match ? match[1] : null;
};

// reportType should be 'dashboard', 'users', or 'messages'
export default function ReportDownloadButton({ reportType }) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      // API call to the unified admin report endpoint
      const response = await fetch(`/api/admin/reports?reportType=${reportType}`);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to generate report.");
      }

      // 1. Get filename from server's response header
      const disposition = response.headers.get("Content-Disposition");
      const filename = getFileNameFromHeader(disposition) || `${reportType}-report.pdf`;

      // 2. Create a blob from the PDF stream and trigger download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const a = document.createElement("a");
      a.href = url;
      a.download = filename; 
      document.body.appendChild(a);
      a.click();
      
      a.remove();
      window.URL.revokeObjectURL(url);

      toast.success("Report download started!");

    } catch (error) {
      console.error(`Report generation failed for ${reportType}:`, error);
      toast.error(`Could not generate report. ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button 
      onClick={handleClick} 
      disabled={loading}
      className="bg-indigo-600 hover:bg-indigo-700 transition gap-2"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Download className="h-4 w-4" />
      )}
      Download Report
    </Button>
  );
}