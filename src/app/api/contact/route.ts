import { NextResponse } from "next/server";

/**
 * Lead intake. If TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID env vars are set,
 * each lead is delivered straight to your Telegram — the most practical
 * CRM-zero setup for the Uzbek market. Otherwise the request just validates
 * and returns 200 (wire an email service or CRM here later).
 */
export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // honeypot
  if (body.website) return NextResponse.json({ ok: true });

  const { name, phone, email, message } = body;
  if (!name?.trim() || !phone?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (token && chatId) {
    const text = [
      "🔵 New lead — Vertex AI UZ",
      `👤 ${name}${body.company ? ` · ${body.company}` : ""}`,
      `📞 ${phone}`,
      `✉️ ${email}`,
      body.service ? `🧩 Service: ${body.service}` : null,
      body.budget ? `💰 Budget: ${body.budget}` : null,
      `📝 ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text }),
      });
    } catch {
      return NextResponse.json({ ok: false }, { status: 502 });
    }
  }

  return NextResponse.json({ ok: true });
}
