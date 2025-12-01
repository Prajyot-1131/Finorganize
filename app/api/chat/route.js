import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// ✅ Ensure your .env.local includes:
// GEMINI_API_KEY=your_actual_api_key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {
    const { messages } = await req.json();

    // Combine messages into a single prompt string
    const prompt = messages.map(m => `${m.role}: ${m.content}`).join("\n");

    // ✅ Use a valid, up-to-date model name (gemini-2.5-pro is current)
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

    // ✅ Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const aiResponse = response.text();

    // Return response as JSON
    return NextResponse.json({ reply: aiResponse });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      {
        reply: "Sorry, something went wrong.",
        error: error.message || "Unknown error",
      },
      { status: 500 }
    );
  }
}
