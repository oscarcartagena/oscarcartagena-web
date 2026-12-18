import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim();
  const message = String(body?.message ?? "").trim();

  if (!name || !email || !message || !EMAIL_RE.test(email) || message.length > 20000) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? "oscar@augexp.com";
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error("Missing RESEND_API_KEY or CONTACT_FROM_EMAIL");
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  const subject = message.startsWith("Postulación:")
    ? `Postulación sesiones 1 a 1: ${name}`
    : message.startsWith("Application:")
      ? `Postulación sesiones 1 a 1 (EN): ${name}`
      : `Contacto web: ${name}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `Oscar Cartagena web <${from}>`,
      to: [to],
      reply_to: `${name} <${email}>`,
      subject,
      text: `Nombre: ${name}\nCorreo: ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    console.error("Resend error", res.status, detail.slice(0, 300));
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
