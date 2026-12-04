import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { isLeadSource, leadSourceLabel, LEAD_SOURCE_DETAIL_MAX } from "../../_lib/lead-source";

export const runtime = "nodejs"; // nodemailer requires Node runtime, not Edge.

const TO_EMAIL = "hello@cpxi-asia.com";

type Payload = {
  name?: string;
  company?: string;
  email?: string;
  message?: string;
  source?: string;
  sourceDetail?: string;
};

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  // Optional. An unknown value is ignored rather than rejected, so a stale form never blocks a lead.
  const rawSource = typeof body.source === "string" ? body.source : "";
  const source = isLeadSource(rawSource) ? rawSource : "";
  const sourceDetail =
    source && typeof body.sourceDetail === "string"
      ? body.sourceDetail.replace(/\s+/g, " ").trim().slice(0, LEAD_SOURCE_DETAIL_MAX)
      : "";
  const heardVia = (source && leadSourceLabel(source)) || "Not given";

  if (!name || !company || !email || !message) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    // Graceful no-op: log to server, succeed to client.
    // Set SMTP_USER + SMTP_PASS via `vercel env add` to enable delivery.
    console.warn("[contact] SMTP_USER/SMTP_PASS missing — lead captured but not emailed:", {
      name,
      company,
      email,
      message,
      heardVia,
      sourceDetail,
    });
    return NextResponse.json({ ok: true, delivered: false });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: smtpUser, pass: smtpPass },
  });

  try {
    await transporter.sendMail({
      from: `"CPXi Asia Website" <${smtpUser}>`,
      to: TO_EMAIL,
      replyTo: `"${name}" <${email}>`,
      subject: `New website lead: ${company}`,
      text: [
        `Name:    ${name}`,
        `Company: ${company}`,
        `Email:   ${email}`,
        `Heard via: ${heardVia}`,
        ...(sourceDetail ? [`Source detail: ${sourceDetail}`] : []),
        ``,
        `Message:`,
        message,
        ``,
        `(Reply to this email to respond directly to ${name}.)`,
      ].join("\n"),
    });
  } catch (err) {
    console.error("[contact] SMTP send failed:", err);
    return NextResponse.json({ error: "Email delivery failed." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered: true });
}
