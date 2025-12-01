import Link from "next/link";
import { Github, Linkedin, Zap } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import React from 'react';


const FooterPage = () => {
  return (
    // Clean, light background and border to separate from the content above
    <footer className="bg-gray-50 border-t border-gray-200 text-gray-700 py-12 px-4">

      <div className="container mx-auto max-w-7xl">
        
        {/* --- Top Section: Branding, Links, and Social --- */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-16">
          
          {/* Column 1: Branding and Mission */}
          <div className="col-span-2 md:col-span-1 space-y-3 pr-8">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              Finorgenize
            </h2>
            <p className="text-sm text-gray-500">
              Your AI partner for lasting financial clarity and control.
            </p>
            <div className="flex space-x-4 pt-2">
              {/* Social Links */}
              <Link href="https://twitter.com" aria-label="Twitter/X" className="text-gray-400 hover:text-indigo-600 transition">
                <FaXTwitter className="w-5 h-5" />
              </Link>
              <Link href="https://linkedin.com" aria-label="LinkedIn" className="text-gray-400 hover:text-indigo-600 transition">
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link href="https://github.com" aria-label="GitHub" className="text-gray-400 hover:text-indigo-600 transition">
                <Github className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          {/* Column 2: Product Links */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-gray-900 uppercase tracking-wider">Product</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/dashboard" className="hover:text-indigo-600 transition">Dashboard</Link></li>
              <li><Link href="/Features" className="hover:text-indigo-600 transition">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-indigo-600 transition">Pricing</Link></li>
            </ul>
          </div>

          {/* Column 3: Company Links */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-gray-900 uppercase tracking-wider">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/about" className="hover:text-indigo-600 transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-indigo-600 transition">Contact</Link></li>
              <li><Link href="/blog" className="hover:text-indigo-600 transition">Blog</Link></li>
            </ul>
          </div>
          
          {/* Column 4: Legal Links */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-gray-900 uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/privacy" className="hover:text-indigo-600 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-indigo-600 transition">Terms of Service</Link></li>
            </ul>
          </div>

        </div>

        {/* --- Bottom Section: Copyright --- */}
        <div className="border-t border-gray-200 mt-12 pt-6 text-center text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} Finorgenize. All rights reserved.
          </p>
          <p className="mt-1">
            Built with <span className="text-red-500">❤️</span> and AI.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default FooterPage; 