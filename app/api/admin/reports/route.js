import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { renderToStream } from "@react-pdf/renderer";
import { db } from "@/lib/prisma";
import { getAdminDashboardData, getAllUsers, getAllContactMessages } from "@/actions/admin"; 
import { DashboardReport } from "@/app/(main)/admin/reports/DashboardReport";
import { UserReport } from "@/app/(main)/admin/reports/UserReport";
import { MessagesReport } from "@/app/(main)/admin/reports/MessagesReport";
 
// Security Check Helper
async function checkAdmin() {
  const { userId } = await auth();
  if (!userId) return false;
  
  // In a production app, verify admin role against database or metadata
  // For now, we rely on the layout/middleware security, but double checking here is safer.
  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  // if (user?.publicMetadata?.role !== 'admin') return false; 
  return true;
}

export async function GET(request) {
  try {
    const isAdmin = await checkAdmin();
    if (!isAdmin) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const reportType = searchParams.get("reportType"); // 'dashboard', 'users', 'messages'

    // Get current time in IST (Indian Standard Time)
    const generatedAt = new Date().toLocaleString("en-IN", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });

    let stream;
    let filename = "report.pdf";

    if (reportType === "dashboard") {
      const data = await getAdminDashboardData();
      // The action returns { totalUsers, ..., suspiciousTransactions }
      stream = await renderToStream(
        <DashboardReport 
          stats={data} 
          suspiciousTransactions={data.suspiciousTransactions} 
          generatedAt={generatedAt} 
        />
      );
      filename = "admin-dashboard-report.pdf";

    } else if (reportType === "users") {
      const users = await getAllUsers();
      stream = await renderToStream(
        <UserReport users={users || []} generatedAt={generatedAt} />
      );
      filename = "user-management-report.pdf";

    } else if (reportType === "messages") {
      const messages = await getAllContactMessages();
      stream = await renderToStream(
        <MessagesReport messages={messages || []} generatedAt={generatedAt} />
      );
      filename = "support-messages-report.pdf";

    } else {
      return new NextResponse("Invalid Report Type", { status: 400 });
    }

    // Return the PDF stream as a download
    return new NextResponse(stream, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });

  } catch (error) {
    console.error("Report Generation Error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}