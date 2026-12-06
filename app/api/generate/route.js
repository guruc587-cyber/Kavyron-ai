import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const companyName =
      body.company || body.businessName || body.factory || "Kavyron AI";
    const enquiry =
      body.prompt || body.message || body.enquiry || body.question || "";

    if (!enquiry.trim()) {
      return NextResponse.json(
        { error: "Please enter a customer enquiry." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured on Vercel." },
        { status: 500 }
      );
    }

    const systemPrompt = `You are a professional, helpful customer service and sales assistant for "${companyName}". Give a clear, polite, practical response to this customer enquiry:\n\n${enquiry}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemPrompt }] }],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.error?.message || "Gemini API request failed." },
        { status: response.status }
      );
    }

    const replyText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response generated.";

    return NextResponse.json({
      reply: replyText,
      response: replyText,
      message: replyText,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Internal server error." },
      { status: 500 }
    );
  }
}
