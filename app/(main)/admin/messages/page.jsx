 import { getAllContactMessages } from "@/actions/admin";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MessageSquare, Loader2, CheckCircle2, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

 
import ReportDownloadButton from "../_components/ReportDownloadButton";
import MessageStatusUpdater from "../_components/MessageStatusUpdater";
// --- IMPORT REPORT BUTTON ---
 

// Utility to get badge appearance
const getStatusBadge = (status) => {
  switch (status) {
    case 'NEW':
      return <Badge variant="destructive" className="bg-red-500 hover:bg-red-600 text-white gap-1"><AlertTriangle className="h-3 w-3"/> New</Badge>;
    case 'IN_PROGRESS':
      return <Badge variant="secondary" className="bg-yellow-500 hover:bg-yellow-600 text-white gap-1"><Loader2 className="h-3 w-3 animate-spin"/> In Progress</Badge>;
    case 'RESOLVED':
      return <Badge className="bg-teal-500 hover:bg-teal-600 text-white gap-1"><CheckCircle2 className="h-3 w-3"/> Resolved</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};


export default async function AdminMessagesPage() {
  // Fetch messages securely
  const messages = (await getAllContactMessages()) || [];

  return (
    <TooltipProvider>
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
            <MessageSquare className="h-7 w-7 text-indigo-600" />
            Support Messages
          </h1>
          <p className="text-muted-foreground">
            Monitor and respond to {messages.length} user submissions.
          </p>
        </div>
        
        {/* --- DOWNLOAD BUTTON --- */}
        <ReportDownloadButton reportType="messages" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contact Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto shadow-md">
            <Table className="min-w-[1200px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[180px]">Received</TableHead>
                  <TableHead className="w-[200px]">Sender</TableHead>
                  <TableHead className="w-[450px]">Message Preview</TableHead>
                  <TableHead className="w-[120px]">Status</TableHead>
                  <TableHead className="text-right w-[150px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {messages.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      No new contact messages found.
                    </TableCell>
                  </TableRow>
                ) : (
                  messages.map((message) => (
                    <TableRow key={message.id}>
                      <TableCell>
                        {/* Safely format date from ISO string */}
                        {format(new Date(message.createdAt), 'MMM d, yyyy - h:mm a')}
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-gray-900">{message.fullName}</div>
                        <div className="text-xs text-muted-foreground">{message.email}</div>
                      </TableCell>
                      <TableCell className="text-sm text-gray-700 whitespace-pre-wrap">
                        {/* Tooltip wrapping the message preview for full content view */}
                        <Tooltip>
                            <TooltipTrigger className="text-left w-full block truncate">
                                {/* Display truncated message */}
                                {message.message.length > 100 ? `${message.message.substring(0, 100)}...` : message.message}
                            </TooltipTrigger>
                            <TooltipContent className="max-w-xl p-4 bg-gray-800 text-white rounded-lg shadow-xl z-50">
                                <p className="font-semibold mb-1">Full Message from {message.fullName}:</p>
                                {message.message}
                            </TooltipContent>
                        </Tooltip>
                      </TableCell>
                      <TableCell>
                        {/* Display current status using the Badge utility */}
                        {getStatusBadge(message.status)}
                      </TableCell>
                      <TableCell className="text-right">
                        {/* Client Component to handle status updates */}
                        <MessageStatusUpdater 
                            messageId={message.id} 
                            initialStatus={message.status} 
                        />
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
    </TooltipProvider>
  );
}