import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactSchema } from "@/lib/contact-schema";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function verifyTurnstile(token?: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret,
        response: token
      })
    }
  );

  const data = (await response.json()) as { success?: boolean };
  return Boolean(data.success);
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = contactSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Please check the form fields and try again." },
        { status: 400 }
      );
    }

    const turnstileOk = await verifyTurnstile(parsed.data.turnstileToken);
    if (!turnstileOk) {
      return NextResponse.json(
        { message: "Spam protection failed. Please refresh and try again." },
        { status: 403 }
      );
    }

    const {
      inquiryType,
      companyName,
      personName,
      email,
      phone,
      country,
      materialType,
      estimatedQuantity,
      message
    } = parsed.data;

    const requiredEnv = [
      "SMTP_HOST",
      "SMTP_PORT",
      "SMTP_USER",
      "SMTP_PASS",
      "INQUIRY_TO_EMAIL",
      "INQUIRY_FROM_EMAIL"
    ];
    const missing = requiredEnv.filter((key) => !process.env[key]);

    if (missing.length > 0) {
      return NextResponse.json(
        {
          message:
            "Inquiry received, but email delivery is not configured yet. Please add SMTP environment variables."
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    await transporter.sendMail({
      from: process.env.INQUIRY_FROM_EMAIL,
      to: process.env.INQUIRY_TO_EMAIL,
      replyTo: email,
      subject: `New ${inquiryType} inquiry from ${companyName}`,
      text: [
        `Inquiry Type: ${inquiryType}`,
        `Company: ${companyName}`,
        `Person: ${personName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Country: ${country}`,
        `Material Type: ${materialType}`,
        `Estimated Quantity: ${estimatedQuantity}`,
        "",
        message
      ].join("\n"),
      html: `
        <h2>New website inquiry</h2>
        <p><strong>Inquiry Type:</strong> ${escapeHtml(inquiryType)}</p>
        <p><strong>Company:</strong> ${escapeHtml(companyName)}</p>
        <p><strong>Person:</strong> ${escapeHtml(personName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Country:</strong> ${escapeHtml(country)}</p>
        <p><strong>Material Type:</strong> ${escapeHtml(materialType)}</p>
        <p><strong>Estimated Quantity:</strong> ${escapeHtml(estimatedQuantity)}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `
    });

    return NextResponse.json({
      message: "Thank you. Our team will contact you shortly."
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to submit inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
