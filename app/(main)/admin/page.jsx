import { getAdminDashboardData, getAllContactMessages } from "@/actions/admin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, Activity, AlertTriangle, CreditCard, Wallet, DollarSign, MessageSquare } from "lucide-react";
 
import Link from "next/link";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import ReportDownloadButton from "./_components/ReportDownloadButton";
import AdminStats from "./_components/AdminStats";
// --- IMPORT REPORT BUTTON ---
 

// Utility to get badge appearance
const getStatusBadge = (status) => {
  switch (status) {
    case 'NEW':
      return <Badge variant="destructive" className="bg-red-500 hover:bg-red-600 text-white gap-1">New</Badge>;
    case 'IN_PROGRESS':
      return <Badge variant="secondary" className="bg-yellow-500 hover:bg-yellow-600 text-white gap-1">In Progress</Badge>;
    case 'RESOLVED':
      return <Badge className="bg-teal-500 hover:bg-teal-600 text-white gap-1">Resolved</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};


export default async function AdminDashboard() {
  // Server-side data fetching
  const data = await getAdminDashboardData();
  const allMessages = (await getAllContactMessages()) || [];
  const newMessages = allMessages.filter(m => m.status === 'NEW').slice(0, 5); 

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            System overview, user monitoring, and security alerts.
          </p>
        </div>
        {/* --- ADD BUTTON HERE --- */}
        <ReportDownloadButton reportType="dashboard" />
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalUsers}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalTransactions}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{data.totalVolume?.toLocaleString() || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Accounts</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalAccounts}</div>
          </CardContent>
        </Card>
      </div>

      {/* Client Component for Charts */}
      <AdminStats stats={data} accountsByType={data.accountsByType} />

      {/* Feedback Message Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-indigo-500" />
                Feedback Messages ({newMessages.length} New)
            </h2>
            <Link href="/admin/messages">
                <Button variant="link" className="text-indigo-600">
                    View All Messages
                </Button>
            </Link>
        </div>
        
        <div className="rounded-md border bg-white shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Received</TableHead>
                <TableHead>Sender</TableHead>
                <TableHead className="w-[60%]">Message Preview</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {newMessages.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    All support messages are currently resolved or viewed!
                  </TableCell>
                </TableRow>
              ) : (
                newMessages.map((message) => (
                  <TableRow key={message.id}>
                    <TableCell>
                      {format(new Date(message.createdAt), 'MMM d, h:mm a')}
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{message.fullName}</div>
                      <div className="text-xs text-muted-foreground">{message.email}</div>
                    </TableCell>
                    <TableCell className="text-sm text-gray-700 whitespace-pre-wrap">
                        {message.message.length > 80 ? `${message.message.substring(0, 80)}...` : message.message}
                    </TableCell>
                    <TableCell className="text-right">
                        {getStatusBadge(message.status)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      
      {/* Suspicious Activity Monitor */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            High Value Transactions ({">"} ₹5,000)
          </h2>
        </div>
        
        <div className="rounded-md border bg-white shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Account</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.suspiciousTransactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No high-value transactions found.
                  </TableCell>
                </TableRow>
              ) : (
                data.suspiciousTransactions.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell>
                      <div className="font-medium">{tx.user.name}</div>
                      <div className="text-xs text-muted-foreground">{tx.user.email}</div>
                    </TableCell>
                    <TableCell className="font-bold text-red-600">
                      ₹{tx.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={tx.type === "EXPENSE" ? "destructive" : "default"}
                        className="capitalize"
                      >
                        {tx.type.toLowerCase()}
                      </Badge>
                    </TableCell>
                    <TableCell>{tx.account.name}</TableCell>
                    <TableCell>{tx.date ? new Date(tx.date).toLocaleDateString() : 'N/A'}</TableCell>
                    <TableCell className="text-right">
                        <Badge variant="outline" className="cursor-pointer hover:bg-red-50">
                            Flag
                        </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}