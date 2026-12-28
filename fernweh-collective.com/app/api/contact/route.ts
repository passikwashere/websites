import { NextResponse } from "next/server";

// passikmusic.com already has a working mail setup that delivers to CONTACT_EMAIL
const MAIL_ENDPOINT = "https://www.passikmusic.com/api/booking";

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const subject = text(body.subject, 130);

  try {
    const res = await fetch(MAIL_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: text(body.name, 120),
        email: text(body.email, 200),
        subject: subject ? `Fernweh: ${subject}` : "Fernweh website",
        message: text(body.message, 5000),
        company_website: text(body.company_website, 200),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return NextResponse.json({ ok: true });
    if (res.status === 400) {
      return NextResponse.json({ error: "Please fill in your name, a valid email and a message." }, { status: 400 });
    }
    console.error("[contact] mail endpoint answered", res.status);
  } catch (err) {
    console.error("[contact] mail endpoint unreachable", err);
  }
  return NextResponse.json({ error: "Your message could not be sent." }, { status: 502 });
}
