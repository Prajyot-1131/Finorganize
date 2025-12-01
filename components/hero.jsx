"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRight, Zap, TrendingUp, DollarSign } from "lucide-react";

// --- Hero Section Component: Classy, AI-Focused UI ---
const HeroSection = () => {

  return (
    // Clean top padding and subtle background color for separation
    <div className="pt-20 pb-32 md:pt-32 md:pb-40 bg-gray-50 overflow-hidden relative">
      
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* --- LEFT SIDE: Value Proposition & CTAs --- */}
          <div className="lg:col-span-7 text-center lg:text-left">
            
            {/* Tagline */}
            <p className="text-sm font-semibold text-indigo-700 uppercase tracking-widest mb-3 flex items-center justify-center lg:justify-start">
              <Zap className="h-4 w-4 mr-2 text-indigo-500" />
              AI-POWERED FINANCIAL INTELLIGENCE
            </p>

            {/* Headline: Elegant and Bold */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-6 text-gray-900 leading-snug">
              Achieve Financial <br className="hidden lg:inline" />
              Clarity with <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600">
                Finorgenize
              </span>
            </h1>
            
            {/* Subtext: Clear and Concise */}
            <p className="text-xl text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0">
              Track, analyze, and optimize your spending with smart automation and personalized insights powered by Gemini AI.
            </p>
            
            {/* CTA Buttons: Professional and prominent */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start">
              <Link href="/dashboard">
                <Button 
                  size="lg" 
                  className="px-8 py-6 w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white text-lg shadow-xl shadow-indigo-300 transition duration-300"
                >
                  Start Organizing Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="FinOrganize.mp4">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="px-8 py-6 w-full sm:w-auto border-gray-300 text-gray-700 hover:bg-gray-200 text-lg transition duration-300"
                >
                  Watch AI Demo
                </Button>
              </Link>
            </div>
          </div>
          
          {/* --- RIGHT SIDE: Visual Mockup (Conceptual, Classy Look) --- */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-16 lg:mt-0">
            {/* Conceptual Image of financial charts/devices */}
            <Image
              // Placeholder for a high-quality, conceptual finance visual
              src="/banner.jpeg"
              width={650}
              height={450}
              alt="AI Finance Tracking Dashboard Mockup"
              priority
              className="rounded-xl shadow-2xl border border-gray-200 transform hover:scale-[1.01] transition duration-500 ease-in-out"
            />
          </div>
        </div>
        
        {/* --- Trust/Value Indicators --- */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-4 rounded-lg">
                <TrendingUp className="h-8 w-8 mx-auto text-teal-500 mb-2" />
                <h3 className="font-bold text-lg text-gray-800">Automated Insights</h3>
                <p className="text-sm text-gray-500">Identify savings opportunities instantly.</p>
            </div>
            <div className="p-4 rounded-lg">
                <DollarSign className="h-8 w-8 mx-auto text-indigo-500 mb-2" />
                <h3 className="font-bold text-lg text-gray-800">Precise Budgeting</h3>
                <p className="text-sm text-gray-500">Track against monthly goals with 100% accuracy.</p>
            </div>
            <div className="p-4 rounded-lg">
                <Zap className="h-8 w-8 mx-auto text-yellow-500 mb-2" />
                <h3 className="font-bold text-lg text-gray-800">Real-time Sync</h3>
                <p className="text-sm text-gray-500">Connects securely to all your financial accounts.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;