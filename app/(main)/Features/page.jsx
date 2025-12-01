"use client";

import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";

export default function FeaturesPage() {
  return (
    <>
      <SignedIn>
        <section className="bg-gray-50 min-h-screen">
          {/* Hero Section */}
          <div className="max-w-7xl mx-auto px-6 py-20 text-center">
            <h1 className="text-5xl font-extrabold text-gray-900">
              Powerful <span className="text-blue-600">Features</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
              FinOrganize comes packed with smart, AI-powered tools to help you
              manage your money with ease and confidence.  
            </p>
          </div>

          {/* Features Grid */}
          <div className="max-w-6xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-3">
            <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold text-blue-600">
                💡 Smart Budgeting
              </h3>
              <p className="mt-4 text-gray-600">
                Automatically track your income and expenses, and get AI-driven
                insights to stay on top of your budget.
              </p>
            </div>

            <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold text-blue-600">
                📊 Visual Reports
              </h3>
              <p className="mt-4 text-gray-600">
                Beautiful charts and reports make it easy to see where your
                money goes and how you can save more.
              </p>
            </div>

            <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold text-blue-600">
                🔔 Smart Alerts
              </h3>
              <p className="mt-4 text-gray-600">
                Get reminders for upcoming bills, spending limits, and unusual
                transactions to stay financially safe.
              </p>
            </div>

            <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold text-blue-600">
                🤖 AI Assistant
              </h3>
              <p className="mt-4 text-gray-600">
                Ask financial questions anytime. Our built-in AI assistant gives
                you instant, accurate answers.
              </p>
            </div>

            <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold text-blue-600">
                🌍 Multi-Currency
              </h3>
              <p className="mt-4 text-gray-600">
                Track expenses in multiple currencies and get real-time
                conversion updates for international users.
              </p>
            </div>

            <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold text-blue-600">
                🔐 Secure & Private
              </h3>
              <p className="mt-4 text-gray-600">
                Your data is fully encrypted and protected with enterprise-level
                security — your privacy is our priority.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center py-16 bg-blue-600 text-white">
            <h2 className="text-3xl font-bold">
              Experience Smarter Finance Today
            </h2>
            <p className="mt-4">
              Discover how FinOrganize can transform the way you manage your
              money.
            </p>
            <button className="mt-6 px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition">
              Try it Now
            </button>
          </div>
        </section>
      </SignedIn>

      
    </>
  );
}
