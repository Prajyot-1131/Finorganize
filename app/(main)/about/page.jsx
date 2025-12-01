 "use client";

import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";

export default function AboutPage() {
  return (
    <>
      <SignedIn>
        <section className="bg-gray-50 min-h-screen">
          {/* Hero Section */}
          <div className="max-w-7xl mx-auto px-6 py-20 text-center">
            <h1 className="text-5xl font-extrabold text-gray-900">
              About <span className="text-blue-600">FinOrganize</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
              FinOrganize is an AI-powered finance tracker designed to help you
              take control of your money. From budgeting and expense tracking to
              personalized insights, we make finance simple and smart.
            </p>
          </div>

          {/* Mission Section */}
          <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
            <img
              src="finance tracker.jpg"
              alt="Finance Growth"
              className="rounded-2xl shadow-lg"
            />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Our Mission 🚀
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                We believe financial freedom should be accessible to everyone.
                Our mission is to empower users with smart tools that make
                managing money stress-free. Whether you’re saving, investing, or
                tracking expenses — FinOrganize helps you every step of the way.
              </p>
            </div>
          </div>

          {/* Values Section */}
          <div className="bg-white py-16">
            <div className="max-w-6xl mx-auto px-6 text-center">
              <h2 className="text-3xl font-bold text-gray-900">
                Our Core Values
              </h2>
              <div className="mt-10 grid gap-8 md:grid-cols-3">
                <div className="p-6 rounded-xl bg-gray-50 shadow-sm hover:shadow-md transition">
                  <h3 className="text-xl font-semibold text-blue-600">
                    Transparency
                  </h3>
                  <p className="mt-3 text-gray-600">
                    Clear insights into your money — no hidden data, no
                    confusion.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-gray-50 shadow-sm hover:shadow-md transition">
                  <h3 className="text-xl font-semibold text-blue-600">
                    Simplicity
                  </h3>
                  <p className="mt-3 text-gray-600">
                    Finance doesn’t need to be complex. We make it simple,
                    intuitive, and user-friendly.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-gray-50 shadow-sm hover:shadow-md transition">
                  <h3 className="text-xl font-semibold text-blue-600">
                    Innovation
                  </h3>
                  <p className="mt-3 text-gray-600">
                    Using AI to give you smarter financial decisions and
                    predictions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center py-16 bg-blue-600 text-white">
            <h2 className="text-3xl font-bold">
              Ready to Take Control of Your Finances?
            </h2>
            <p className="mt-4">
              Join thousands of users already managing their money smarter.
            </p>
            <button className="mt-6 px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition">
              Get Started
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
