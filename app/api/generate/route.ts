import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(request: Request) {
  try {
    const { topic, tone, length, instructions } = await request.json();

    const prompt = `
You are an expert business email writer.

Write a professional email.

Requirements:
- Return ONLY the email.
- Do not explain anything.
- Use clear formatting.
- Add a subject line.

Topic:
${topic}

Tone:
${tone}

Length:
${length}

Additional instructions:
${instructions}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return NextResponse.json({
      email: response.text,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to generate email",
      },
      {
        status: 500,
      },
    );
  }
}
