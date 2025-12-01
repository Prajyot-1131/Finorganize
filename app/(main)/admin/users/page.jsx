import { getAllUsers } from "@/actions/admin";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import UserActions from "./_components/UserActions"; 
import ReportDownloadButton from "../_components/ReportDownloadButton";
// --- IMPORT REPORT BUTTON ---
// This path assumes ReportDownloadButton is in app/(main)/admin/_components/
 

export default async function UserManagementPage() {
  // Fetch users with safety check to prevent 'map of undefined' errors
  const users = (await getAllUsers()) || [];

  return (
    <div className="space-y-6">
      {/* Header with Download Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground">
            View and manage {users.length} registered users.
          </p>
        </div>
        {/* --- REPORT GENERATION BUTTON --- */}
        <ReportDownloadButton reportType="users" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Users Directory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto">
            <Table className="min-w-[900px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[250px]">User</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Accounts</TableHead>
                  <TableHead>Activity</TableHead>
                  <TableHead className="text-right">Total Balance</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No users found.
                    </TableCell>
                  </TableRow>
                ) : (
                  users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarImage src={user.imageUrl} alt={user.name} />
                            <AvatarFallback>{user.name?.charAt(0) || "U"}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.name || "Unknown User"}</div>
                            <div className="text-xs text-muted-foreground">
                              {user.email}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {user._count.accounts} Accounts
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {user._count.transactions} Transactions
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-mono font-medium">
                        ${user.balance.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        <UserActions userId={user.id} />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}