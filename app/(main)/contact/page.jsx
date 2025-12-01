 "use client";

import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";
import { useState } from "react";
import { toast } from "sonner";
import { Mail, MapPin, Phone } from "lucide-react"; 
import useFetch from "@/hooks/use-fetch"; 
import { submitContactForm } from "@/actions/contact"; 
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [formData, setFormData] = useState({ fullName: "", email: "", message: "" });
  const [formKey, setFormKey] = useState(0); // Key to reset the form fields

  const {
    loading: isLoading,
    fn: submitFn,
  } = useFetch(submitContactForm);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Create FormData object from the event target
    const data = new FormData(e.target);
    
    // Simple validation
    if (!data.get('fullName') || !data.get('email') || !data.get('message')) {
        toast.error("Please fill in all fields.");
        return;
    }
    
    // Call the server action wrapped by useFetch
    const result = await submitFn(data);

    // --- FIX: Check if result exists before accessing 'success' ---
    if (result && result.success) {
      toast.success("Message sent successfully! We will get back to you soon.");
      // Reset the form fields and state
      setFormData({ fullName: "", email: "", message: "" });
      setFormKey(prev => prev + 1); // Force form reset
    } else {
      // FIX: Safely access the error property
      toast.error(result?.error || "Failed to send message. Please check your connection.");
    }
  };

  const infoBlocks = [
    { icon: Mail, title: "Email Support", content: "support@finorganize.com", color: "text-blue-200" },
    { icon: MapPin, title: "Global Office", content: "Dubai, United Arab Emirates", color: "text-blue-200" },
    { icon: Phone, title: "Phone Line", content: "+971-123-456-789", color: "text-blue-200" },
  ];

  return (
    <div className="pt-20 md:pt-24 min-h-screen bg-gray-50 flex items-center justify-center">
      <SignedIn>
        <section className="px-6 py-16 w-full max-w-6xl">
          <div className="w-full bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2 border border-gray-100">
            
            {/* Left Section - Info (Modern Blue Design) */}
            <div className="bg-indigo-600 text-white p-10 flex flex-col justify-center">
              <h2 className="text-4xl font-extrabold tracking-tight">Let’s Connect</h2>
              <p className="mt-4 text-indigo-200">
                Have questions about Finorgenize? We’re here to help you with product info, pricing, or support.
              </p>

              <div className="mt-8 space-y-6">
                {infoBlocks.map((block, index) => (
                  <div key={index} className="flex items-start">
                    <block.icon className="h-6 w-6 mr-3 text-teal-400 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-white">{block.title}</h3>
                      <p className="text-indigo-200 text-sm">{block.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Section - Form (Clean White Design) */}
            <div className="p-10">
              <h2 className="text-3xl font-bold text-gray-900">Send us a Message</h2>
              <p className="mt-2 text-gray-500">
                Fill out the form and our team will get back to you shortly.
              </p>

              <form key={formKey} onSubmit={handleSubmit} className="mt-8 space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="fullName" className="block text-gray-700 font-medium">Full Name</label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    placeholder="Enter your name"
                    value={formData.fullName}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition duration-150"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-gray-700 font-medium">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition duration-150"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-gray-700 font-medium">Message</label>
                  <textarea
                    id="message"
                    rows="4"
                    name="message"
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition duration-150"
                  ></textarea>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition disabled:bg-gray-400"
                >
                  {isLoading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </section>
      </SignedIn>

      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </div>
  );
}