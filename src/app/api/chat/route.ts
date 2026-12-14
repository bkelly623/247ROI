import { NextResponse } from "next/server";

import { PRIMARY_PHONE_DISPLAY as PRIMARY_DISPLAY, PRIMARY_PHONE_HREF as PRIMARY_TEL } from "@/app/components/cta";
import { MISSED_CALL_TEXT_BACK_PRICING } from "@/lib/missedCallPricing";

function resolveOpenAIKey(): string | undefined {
  return (
    process.env.OPENAI_API_KEY ||
    process.env.OPENAI_KEY ||
    process.env.EXPO_PUBLIC_OPENAI_API_KEY ||
    process.env.NEXT_PUBLIC_OPENAI_API_KEY
  );
}

const FALLBACK = `Talk to Brendan at /contact, or call/text ${PRIMARY_DISPLAY}. Mention the workflow you want to improve.`;

export async function POST(req: Request) {
  const key = resolveOpenAIKey();
  if (!key) {
    return NextResponse.json({ reply: FALLBACK });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ reply: "Invalid request." }, { status: 400 });
  }

  const messages = (body as { messages?: { role: string; content: string }[] }).messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ reply: "No message provided." }, { status: 400 });
  }

  const system = `You are 247ROI's website assistant. Keep answers short (2-4 sentences), plain English, no hype.

247ROI helps small businesses respond faster to customers and reduce repetitive work with missed-call text back, AI receptionists, lead follow-up, workflow automation, dashboards, client portals, and custom software.

Real offers and pricing when asked:
- Missed-call text back: ${MISSED_CALL_TEXT_BACK_PRICING.headline} ${MISSED_CALL_TEXT_BACK_PRICING.premium}
- Custom software and automation: scoped per project after a conversation with Brendan (no fixed public price).

Never mention the AI Opportunity Audit, business systems audit, or /ai-opportunity-audit.

Best next steps: /contact ("Talk to Brendan") or call/text ${PRIMARY_DISPLAY} (${PRIMARY_TEL}) or email brendan@get247roi.com.

Never mention other phone numbers. No GoHighLevel, internal tools, or implementation details.`;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: system }, ...messages],
        temperature: 0.5,
        max_tokens: 280,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("OpenAI error", res.status, err);
      return NextResponse.json({ reply: FALLBACK });
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const reply = data.choices?.[0]?.message?.content?.trim();
    return NextResponse.json({ reply: reply || FALLBACK });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ reply: FALLBACK });
  }
}