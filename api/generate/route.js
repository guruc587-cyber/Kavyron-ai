import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { businessName, customerQuery } = await req.json();

    if (!customerQuery || !customerQuery.trim()) {
      return NextResponse.json({ error: 'Please enter a customer query.' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is not configured yet in environment variables.' },
        { status: 500 }
      );
    }

    const prompt = `You are an AI customer service and business growth assistant for ${
      businessName?.trim() || 'Kavyron AI'
    }. Provide a polite, clear, helpful, and professional response to the following customer message:\n\n"${customerQuery.trim()}"`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.error?.message || 'Gemini API request failed.' },
        { status: response.status }
      );
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'Sorry, I could not generate a response right now.';

    return NextResponse.json({ reply });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || 'Unexpected server error.' },
      { status: 500 }
    );
  }
}
