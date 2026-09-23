"use client";

import { type FormEvent, useState } from "react";
import { Download, FileText, Mail, MapPin, Phone, Send, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/lib/data";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      message: String(data.get("message") || ""),
    };

    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Failed to send message.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Failed to send message.");
    }
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build your next mobile app"
            description="Open to React Native roles, freelance mobile projects, and product collaborations."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="surface-card flex h-full flex-col gap-5 p-5 sm:p-8">
              <InfoRow icon={User} label="Name" value={siteConfig.name} />
              <InfoRow
                icon={Mail}
                label="Email"
                value={siteConfig.email}
                href={`mailto:${siteConfig.email}`}
              />
              {siteConfig.phone ? (
                <InfoRow
                  icon={Phone}
                  label="Phone"
                  value={siteConfig.phone}
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                />
              ) : null}
              <InfoRow icon={MapPin} label="Location" value={siteConfig.location} />

              <div className="mt-auto space-y-3 border-t border-border pt-5">
                <a
                  href={siteConfig.resumeUrl}
                  className="group flex items-center gap-4 rounded-2xl border border-accent/25 bg-gradient-to-r from-accent/15 via-card to-card p-4 transition hover:border-accent/50 hover:shadow-[0_0_36px_rgba(56,189,248,0.18)]"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-[#041018] shadow-[0_10px_30px_rgba(56,189,248,0.35)]">
                    <FileText size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-foreground">
                      View & download CV
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      Professional resume · Print or save as PDF
                    </span>
                  </span>
                  <Download
                    size={18}
                    className="shrink-0 text-accent transition group-hover:translate-y-0.5"
                  />
                </a>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-border text-sm font-medium transition hover:border-accent/40 hover:text-accent sm:flex-none sm:px-4"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon size={18} />
                    <span className="sm:inline">LinkedIn</span>
                  </a>
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-border text-sm font-medium transition hover:border-accent/40 hover:text-accent sm:flex-none sm:px-4"
                    aria-label="GitHub"
                  >
                    <GithubIcon size={18} />
                    <span className="sm:inline">GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={onSubmit} className="surface-card p-5 sm:p-8" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" required placeholder="Your name" />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                />
              </div>
              <div className="mt-4">
                <label className="mb-2 block text-sm font-medium" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me about the React Native role or app you need..."
                  className="w-full rounded-2xl border border-border bg-background-secondary px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted/60 focus:border-accent/50 focus:ring-2 focus:ring-accent/25"
                />
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button type="submit" disabled={status === "loading"} className="w-full sm:w-auto">
                  <Send size={16} />
                  {status === "loading" ? "Sending…" : "Send Message"}
                </Button>

                {status === "success" ? (
                  <p className="text-sm text-accent" role="status">
                    Message sent — I’ll get back to you soon.
                  </p>
                ) : null}
                {status === "error" ? (
                  <p className="text-sm text-red-400" role="alert">
                    {error}{" "}
                    <a
                      className="underline hover:text-accent"
                      href={`mailto:${siteConfig.email}`}
                    >
                      Email me directly
                    </a>
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
        <Icon size={18} />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          {label}
        </span>
        <span className="mt-1 block break-all text-sm font-medium text-foreground">{value}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-white/5">
        {content}
      </a>
    );
  }

  return <div className="flex items-center gap-3 p-2">{content}</div>;
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-border bg-background-secondary px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-accent/50 focus:ring-2 focus:ring-accent/25"
      />
    </div>
  );
}
