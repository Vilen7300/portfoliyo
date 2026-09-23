"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Store,
  Upload,
  ShieldCheck,
  Rocket,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutFocus, siteConfig } from "@/lib/data";

const journey = [
  {
    icon: Code2,
    title: "Develop",
    text: "React Native apps built for Android & iOS",
  },
  {
    icon: Smartphone,
    title: "Polish",
    text: "UI, performance, and production-ready builds",
  },
  {
    icon: Upload,
    title: "Upload",
    text: "Play Store & App Store submissions handled",
  },
  {
    icon: Store,
    title: "Manage",
    text: "Accounts, listings, and ongoing releases",
  },
];

const projectLogos = [
  { name: "Hey Couriers", src: "/logos/hey-couriers.png" },
  { name: "OutdoorX", src: "/logos/outdoorx.png" },
  { name: "Vibegreet", src: "/logos/vibegreet.png" },
];

const focusIcons = [Rocket, Store, Upload, Code2];

export function About() {
  const reduced = useReducedMotion();

  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-10 right-[-5%] h-80 w-80 rounded-full bg-highlight/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="From first commit to live on the stores"
            description="I don't just write React Native code — I single-handedly take apps from development to Play Store and App Store release."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-4">
          {journey.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={i * 70}>
                <motion.div
                  whileHover={reduced ? undefined : { y: -4 }}
                  className="relative h-full overflow-hidden rounded-3xl border border-border bg-card/70 p-5 backdrop-blur-sm"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
                    <Icon size={18} />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent/80">
                    Step 0{i + 1}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-border bg-card p-7 sm:p-9">
              <div className="pointer-events-none absolute -right-16 top-0 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-highlight/10 blur-3xl" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent">
                  <ShieldCheck size={14} />
                  Solo delivery · Store-ready releases
                </div>

                <p className="mt-5 max-w-2xl font-display text-2xl font-semibold leading-snug tracking-tight text-foreground sm:text-3xl">
                  I&apos;m {siteConfig.name} — a React Native developer based in{" "}
                  {siteConfig.location}.
                </p>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  {siteConfig.profileSummary}
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {[
                    { label: "Play Console", value: "Accounts & uploads" },
                    { label: "App Store", value: "iOS release shipping" },
                    { label: "Ownership", value: "Dev → live end-to-end" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/8 bg-background/50 px-4 py-3"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-foreground">{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    Shipped apps
                  </p>
                  <div className="flex items-center gap-2">
                    {projectLogos.map((logo) => (
                      <div
                        key={logo.name}
                        className="relative h-10 w-10 overflow-hidden rounded-xl border border-border bg-background shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
                        title={logo.name}
                      >
                        <Image
                          src={logo.src}
                          alt={logo.name}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {aboutFocus.map((item, i) => {
              const Icon = focusIcons[i] ?? Code2;
              return (
                <Reveal key={item.title} delay={i * 60}>
                  <motion.div
                    whileHover={reduced ? undefined : { x: 4 }}
                    className="group flex gap-4 rounded-3xl border border-border bg-card/80 p-5 transition hover:border-accent/30 hover:shadow-[0_0_36px_rgba(56,189,248,0.12)]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent transition group-hover:bg-accent/15">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
