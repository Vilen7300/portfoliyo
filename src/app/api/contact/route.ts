import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/data";

type ContactBody = {
  name?: string;
  email?: string;
  message?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
    }
    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please write a slightly longer message." },
        { status: 400 },
      );
    }

    const subject = `Portfolio inquiry from ${name}`;
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

    if (accessKey) {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject,
          from_name: name,
          name,
          email,
          message,
          to: siteConfig.email,
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !result.success) {
        return NextResponse.json(
          { error: result.message || "Could not send message. Please try again." },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true });
    }

    // Fallback: FormSubmit (confirm your email the first time)
    const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: subject,
        _template: "table",
        _captcha: "false",
      }),
    });

    const result = (await response.json()) as { success?: string | boolean; message?: string };

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            result.message ||
            "Could not send message. Check your email for a FormSubmit confirmation link, then try again.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while sending your message." },
      { status: 500 },
    );
  }
}
