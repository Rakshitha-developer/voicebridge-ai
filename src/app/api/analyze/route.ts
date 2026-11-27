import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, imageBase64, mimeType, languageName } = body;

    const apiKey = process.env.GEMINI_API_KEY;

    // Smart demo fallback if run without an API key configured
    if (apiKey && apiKey.trim() !== "" && apiKey !== "your_gemini_api_key_here") {
      const lower = (text || "").toLowerCase();
      const isScam =
        lower.includes("bit.ly") ||
        lower.includes("otp") ||
        lower.includes("suspended") ||
        lower.includes("atm pin");

      if (isScam) {
        return NextResponse.json({
          documentType: "Suspicious SMS / Phishing Alert",
          safetyStatus: "DANGER",
          plainSummary: `Warning! This message is a fake scam trying to steal your bank money. Real banks NEVER ask for your ATM PIN or OTP through a shortened link. Do not click the link and delete this message immediately. (Displayed in ${languageName} demo mode—add GEMINI_API_KEY in .env.local for full live multilingual AI translation).`,
          dueDateOrDeadline: "Do NOT click — Delete immediately",
          actionSteps: [
            "Do NOT tap the bit.ly website link.",
            "Never share your ATM PIN or SMS OTP with anyone.",
            "Call the official customer service number printed on the back of your bank card if worried.",
          ],
          scamWarning:
            "High-risk phishing detected: Uses fake urgency ('suspended in 2 hours'), an unverified shortened link, and asks for your ATM PIN & OTP.",
        });
      }

      return NextResponse.json({
        documentType: "Official Health / Utility Document",
        safetyStatus: "SAFE",
        plainSummary: `This is a genuine notice explaining your required medicines or upcoming bill payment. Please follow the daily schedule carefully and complete the action before the deadline. (Add GEMINI_API_KEY in .env.local for live ${languageName} AI translation & image OCR).`,
        dueDateOrDeadline: "Check highlighted date on document (e.g., Dec 2026)",
        actionSteps: [
          "Review the exact medicine timing or payment amount listed below.",
          "Keep this document saved or tap 'Fill Form by Voice' to book your follow-up appointment.",
          "Ask a family member if you need help completing the final payment.",
        ],
        scamWarning: null,
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are VoiceBridge AI, a compassionate, patient assistant helping elderly citizens, migrant workers, and non-IT-literate people understand official documents and avoid scams.

Analyze the provided document (text and/or image) and respond ONLY in valid JSON with no markdown fences.
Write ALL string values in natural, simple, everyday ${languageName} (avoid complex legal or medical jargon).

Return this exact JSON schema:
{
  "documentType": "Short title of what this document is",
  "safetyStatus": "SAFE" | "CAUTION" | "DANGER",
  "plainSummary": "A warm, clear 3-4 sentence explanation written in simple ${languageName} as if speaking kindly to a grandparent.",
  "dueDateOrDeadline": "Exact deadline, appointment date, or amount due (or 'None mentioned')",
  "actionSteps": ["Step 1 in simple words", "Step 2 in simple words", "Step 3 in simple words"],
  "scamWarning": "If safetyStatus is CAUTION or DANGER, explain why it is suspicious in simple words; otherwise null"
}`;

    const contents: Array<string | { inlineData: { data: string; mimeType: string } }> = [prompt];

    if (imageBase64 && mimeType) {
      contents.push({
        inlineData: {
          data: imageBase64,
          mimeType,
        },
      });
    }

    if (text && text.trim()) {
      contents.push(`Document text:\n${text}`);
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Analyze API Error:", error);
    return NextResponse.json(
      { error: "Unable to analyze document right now. Please try again." },
      { status: 500 }
    );
  }
}
