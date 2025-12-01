 import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, LayoutDashboard, Users, ArrowLeft, Activity, MessageSquare } from "lucide-react";

export default async function AdminLayout({ children }) {
  // 1. Get the current user from Clerk
  const user = await currentUser();

  // 2. Security Check:
  // If the user is not logged in, redirect to sign-in.
  if (!user) {
    return redirect("/sign-in");
  }

  // If the user is logged in but DOES NOT have the 'admin' role in their publicMetadata,
  // redirect them back to the main dashboard.
  // MAKE SURE you have set this metadata in your Clerk Dashboard for your admin user!
  if (user.publicMetadata?.role !== "admin") {
    return redirect("/dashboard");
  }

  // 3. Render the Admin Layout
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* --- Sidebar Navigation --- */}
      <aside className="w-full md:w-64 bg-slate-900 text-white p-6 flex flex-col min-h-screen">
        {/* Logo / Title */}
        <div className="flex items-center gap-2 font-bold text-xl mb-10">
          <ShieldCheck className="h-8 w-8 text-yellow-400" />
          <span>Admin Panel</span>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-2 flex-1">
          <Link
            href="/admin"
            className="flex items-center gap-3 p-3 rounded-md hover:bg-slate-800 transition text-sm font-medium text-gray-300 hover:text-white"
          >
            <LayoutDashboard className="h-5 w-5" />
            Dashboard Overview
          </Link>
          <Link
            href="/admin/users" 
            className="flex items-center gap-3 p-3 rounded-md hover:bg-slate-800 transition text-sm font-medium text-gray-300 hover:text-white"
          >
            <Users className="h-5 w-5" />
            User Management
          </Link>
          {/* Messages Link */}
          <Link
            href="/admin/messages" 
            className="flex items-center gap-3 p-3 rounded-md hover:bg-slate-800 transition text-sm font-medium text-gray-300 hover:text-white"
          >
            <MessageSquare className="h-5 w-5" />
            Messages
          </Link>
           
        </nav>

        {/* Bottom Actions */}
        <div className="pt-6 border-t border-slate-800 mt-auto">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 p-3 rounded-md hover:bg-slate-800 transition text-sm text-gray-400 hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to App
          </Link>
          
          <div className="mt-4 px-3 text-xs text-gray-500">
            <p>Logged in as:</p>
            <p className="text-gray-300 truncate">{user.emailAddresses[0].emailAddress}</p>
          </div>
        </div>
      </aside>

      {/* --- Main Content Area --- */}
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}