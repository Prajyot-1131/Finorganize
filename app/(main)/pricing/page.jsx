"use client";

import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";

export default function PricingPage() {
  return (
    <>
      <SignedIn>
        <section className="bg-gray-50 min-h-screen">
          {/* Hero Section */}
          <div className="max-w-7xl mx-auto px-6 py-20 text-center">
            <h1 className="text-5xl font-extrabold text-gray-900">
              Simple, Transparent <span className="text-blue-600">Pricing</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the plan that fits your needs. No hidden fees, cancel
              anytime.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-3">
            {/* Free Plan */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-8 flex flex-col">
              <h3 className="text-2xl font-semibold text-blue-600">Free</h3>
              <p className="mt-4 text-gray-600 flex-grow">
                Perfect for individuals getting started with finance tracking.
              </p>
              <div className="mt-6 text-4xl font-bold text-gray-900">
                $0 <span className="text-base text-gray-500">/month</span>
              </div>
              <ul className="mt-6 space-y-3 text-gray-600 text-sm text-left">
                <li>✔ Basic expense tracking</li>
                <li>✔ Monthly reports</li>
                <li>✔ Community support</li>
              </ul>
              <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Get Started
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-blue-600 text-white rounded-2xl shadow-lg p-8 flex flex-col transform scale-105">
              <h3 className="text-2xl font-semibold">Pro</h3>
              <p className="mt-4 text-blue-100 flex-grow">
                Best for professionals who want smart AI-powered tools.
              </p>
              <div className="mt-6 text-4xl font-bold">
                $15 <span className="text-base text-blue-200">/month</span>
              </div>
              <ul className="mt-6 space-y-3 text-blue-100 text-sm text-left">
                <li>✔ Everything in Free</li>
                <li>✔ AI financial assistant</li>
                <li>✔ Smart budgeting & alerts</li>
                <li>✔ Priority support</li>
              </ul>
              <button className="mt-8 px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition">
                Upgrade to Pro
              </button>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-8 flex flex-col">
              <h3 className="text-2xl font-semibold text-blue-600">Enterprise</h3>
              <p className="mt-4 text-gray-600 flex-grow">
                For teams & organizations needing advanced financial insights.
              </p>
              <div className="mt-6 text-4xl font-bold text-gray-900">
                $49 <span className="text-base text-gray-500">/month</span>
              </div>
              <ul className="mt-6 space-y-3 text-gray-600 text-sm text-left">
                <li>✔ Everything in Pro</li>
                <li>✔ Multi-user collaboration</li>
                <li>✔ Advanced analytics</li>
                <li>✔ Dedicated account manager</li>
              </ul>
              <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Contact Sales
              </button>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center py-16">
            <h2 className="text-3xl font-bold text-gray-900">
              Start Managing Your Finances Smarter
            </h2>
            <p className="mt-4 text-gray-600">
              Join thousands of users who trust FinOrganize every day.
            </p>
            <button className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition">
              Get Started for Free
            </button>
          </div>
        </section>
      </SignedIn>

      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}
