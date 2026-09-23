"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/ui/HeroVisual";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/lib/data";

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18),transparent_65%)]" />
        <div className="particle left-[15%] top-[30%]" />
        <div className="particle right-[20%] top-[45%]" style={{ animationDelay: "2s" }} />
        <div className="particle left-[55%] top-[70%]" style={{ animationDelay: "4s" }} />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24 xl:gap-28 lg:px-8">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:pr-4"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            {siteConfig.location} · {siteConfig.experience} Experience
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
            Hi, I&apos;m{" "}
            <span className="gradient-text">{siteConfig.name}</span>
          </h1>
          <p className="mt-4 font-display text-xl font-semibold text-foreground sm:text-2xl md:text-3xl">
            {siteConfig.shortRole}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {siteConfig.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#projects">
              View My Work
              <ArrowRight size={16} />
            </Button>
            <Button href={siteConfig.resumeUrl} variant="secondary">
              <Download size={16} />
              Download Resume
            </Button>
            <Button href="#contact" variant="ghost">
              Contact Me
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {[
              { href: siteConfig.socials.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
              { href: siteConfig.socials.github, icon: GithubIcon, label: "GitHub" },
              { href: siteConfig.socials.email, icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-card/60 text-muted transition hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent hover:shadow-[0_0_28px_rgba(56,189,248,0.25)]"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end lg:pl-6"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
