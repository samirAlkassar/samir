import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { SAMIR_SYSTEM_INSTRUCTION } from "../../constants/samir_information";

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();

    // ✅ Get API key at runtime
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("Gemini API key not configured.");

    const ai = new GoogleGenAI({ apiKey });

    // Convert history to Gemini format
    const contents = history.map((h: any) => ({
      role: h.role,
      parts: [{ text: h.text }],
    }));

    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        systemInstruction: SAMIR_SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      },
    });

    return NextResponse.json({ reply: response.text || "I don't know." });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ reply: "Error: cannot process request." }, { status: 500 });
  }
}