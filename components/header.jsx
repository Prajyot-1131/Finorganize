import { SignedOut, SignInButton, SignedIn, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { LayoutDashboard, PenBox, LogIn } from "lucide-react";
// Assuming AdminLink is in components/_components/AdminLink.jsx
// import AdminLink from "./_components/AdminLink";
import { checkUser } from "@/lib/checkUser"; // Assuming this path is correct
import { AiOutlineRobot } from "react-icons/ai";
// import { useState } from "react";

// --- Header Component (Server Component) ---
const Header = async () => {
  // This function runs on the server to check/sync user status
  //  const [chatOpen, setChatOpen] = useState(false);

  await checkUser();

  return (
    // Fixed position, subtle background blur, high Z-index for a modern feel
    <div className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100 shadow-sm">
      <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* --- 1. Logo --- */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={"/logofin.png"} // Update this path to your actual logo
            alt="FinOrganize Logo"
            height={50}
            width={120}
            className="h-9 w-auto object-contain"
          />
        </Link>

        {/* --- 2. Right Side Actions --- */}
        <div className="flex items-center space-x-3">
          {/* Admin Link (Client Component for dynamic role checking) */}
          {/* <SignedIn>
            <AdminLink /> 
          </SignedIn> */}

          {/* AI Button */}
          {/* <Button
            variant="outline"
            onClick={() => setChatOpen(true)}
            className="flex items-center gap-2"
          >
            <AiOutlineRobot size={18} />
            <span className="hidden sm:inline cursor-pointer">Ask AI</span>
          </Button> */}

          {/* User Actions Group (Dashboard, Add Transaction) */}
          <SignedIn>
            <div className="flex items-center space-x-2 md:space-x-4">
              {/* Dashboard Link (Subtle link appearance) */}
              <Link
                href={"/dashboard"}
                className="text-gray-600 hover:text-indigo-600 transition"
              >
                <Button variant="ghost" size="sm" className="p-2 md:p-3">
                  <LayoutDashboard size={18} className="md:mr-2" />
                  <span className="hidden md:inline">Dashboard</span>
                </Button>
              </Link>

              {/* Add Transaction Button (Primary CTA) */}
              <Link href={"/transaction/create"}>
                <Button
                  className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 transition"
                  size="sm"
                >
                  <PenBox size={16} />
                  <span className="hidden sm:inline">Add Transaction</span>
                </Button>
              </Link>
            </div>
          </SignedIn>

          {/* --- 3. Auth Buttons / User Menu --- */}

          <SignedOut>
            <SignInButton mode="modal" forceRedirectUrl="/dashboard">
              <Button
                variant="outline"
                className="cursor-pointer flex items-center gap-1 text-indigo-600 border-indigo-300 hover:bg-indigo-50 transition"
                size="sm"
              >
                <LogIn size={16} />
                Login
              </Button>
            </SignInButton>
          </SignedOut>

          {/* User menu when signed in */}
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-9 h-9",
                },
              }}
            />
          </SignedIn>
        </div>
      </nav>
      {/* <Chatbot isOpen={chatOpen} onClose={() => setChatOpen(false)} /> */}
    </div>
  );
};

export default Header;
