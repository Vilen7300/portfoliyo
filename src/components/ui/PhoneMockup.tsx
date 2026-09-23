"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Car, MapPin, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";

export type PhoneTheme = "orange" | "teal" | "green" | "blue";

const themeStyles: Record<PhoneTheme, { glow: string; border: string }> = {
  orange: {
    glow: "from-orange-500/30 via-orange-400/15 to-transparent",
    border: "border-orange-500/20",
  },
  teal: {
    glow: "from-teal-500/30 via-cyan-400/15 to-transparent",
    border: "border-teal-500/20",
  },
  green: {
    glow: "from-emerald-500/30 via-green-400/15 to-transparent",
    border: "border-emerald-500/20",
  },
  blue: {
    glow: "from-accent/25 via-highlight/10 to-transparent",
    border: "border-white/15",
  },
};

type PhoneMockupProps = {
  title: string;
  screenshots: readonly string[];
  className?: string;
  floating?: boolean;
  theme?: PhoneTheme;
  emptyVariant?: "default" | "cab";
};

function CabBookingScreen({ title }: { title: string }) {
  return (
    <div className="relative flex h-full flex-col bg-[#07111f]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.18),transparent_45%),radial-gradient(circle_at_70%_75%,rgba(34,211,238,0.12),transparent_40%)]" />
      <div className="relative flex items-center justify-between px-5 pb-3 pt-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent/80">
            Cab booking
          </p>
          <p className="mt-1 text-sm font-semibold text-white">{title}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Car size={16} />
        </div>
      </div>

      <div className="relative mx-4 flex-1 overflow-hidden rounded-3xl border border-white/10 bg-[#0b1a2e]">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute left-[18%] top-[22%] h-24 w-px bg-white/20" />
          <div className="absolute left-[18%] top-[22%] h-px w-40 bg-white/20" />
          <div className="absolute left-[38%] top-[40%] h-28 w-px rotate-12 bg-accent/40" />
          <div className="absolute left-[55%] top-[28%] h-2 w-2 rounded-full bg-accent shadow-[0_0_16px_rgba(56,189,248,0.8)]" />
          <div className="absolute left-[42%] top-[58%] h-2 w-2 rounded-full bg-highlight" />
        </div>
        <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-[#0f172a]/95 p-3 backdrop-blur">
          <div className="flex items-start gap-2">
            <MapPin size={14} className="mt-0.5 text-accent" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/45">Pickup</p>
              <p className="text-xs font-medium text-white/90">Current location</p>
            </div>
          </div>
          <div className="my-2 h-px bg-white/10" />
          <div className="flex items-start gap-2">
            <Navigation size={14} className="mt-0.5 text-highlight" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/45">Drop</p>
              <p className="text-xs font-medium text-white/90">Destination</p>
            </div>
          </div>
          <div className="mt-3 rounded-xl bg-accent px-3 py-2 text-center text-xs font-semibold text-[#041018]">
            Book ride
          </div>
        </div>
      </div>

      <div className="relative grid grid-cols-3 gap-2 px-4 py-4">
        {["Economy", "Comfort", "XL"].map((tier, i) => (
          <div
            key={tier}
            className={cn(
              "rounded-xl border px-2 py-2 text-center",
              i === 1
                ? "border-accent/40 bg-accent/15 text-accent"
                : "border-white/10 bg-white/5 text-white/60",
            )}
          >
            <p className="text-[10px] font-semibold">{tier}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PhoneMockup({
  title,
  screenshots,
  className,
  floating = false,
  theme = "blue",
  emptyVariant = "default",
}: PhoneMockupProps) {
  const reduced = useReducedMotion();
  const styles = themeStyles[theme];
  const [index, setIndex] = useState(0);
  const count = screenshots.length;

  useEffect(() => {
    if (count <= 1 || reduced) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 3000);
    return () => window.clearInterval(id);
  }, [count, reduced]);

  const frame = (
    <div className={cn("relative mx-auto w-[250px] sm:w-[280px]", className)}>
      <div
        className={cn(
          "absolute -inset-8 rounded-[3rem] bg-gradient-to-br blur-2xl",
          styles.glow,
        )}
      />
      <div
        className={cn(
          "relative rounded-[2.4rem] border bg-[#020617] p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.55)]",
          styles.border,
        )}
      >
        <div className="overflow-hidden rounded-[1.95rem] border border-white/10 bg-[#020617]">
          <div className="relative h-[480px] overflow-hidden">
            {count > 0 ? (
              screenshots.map((src, i) => (
                <motion.div
                  key={src}
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    opacity: i === index ? 1 : 0,
                    x: reduced
                      ? 0
                      : i === index
                        ? 0
                        : i === (index - 1 + count) % count
                          ? "-18%"
                          : "18%",
                    scale: i === index ? 1 : 0.985,
                  }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ zIndex: i === index ? 2 : 1 }}
                >
                  <Image
                    src={src}
                    alt={`${title} screenshot ${i + 1}`}
                    fill
                    className={cn(
                      "object-center",
                      theme === "orange" || theme === "green"
                        ? "object-contain bg-white"
                        : "object-cover",
                    )}
                    sizes="280px"
                    priority={i === 0}
                  />
                </motion.div>
              ))
            ) : emptyVariant === "cab" ? (
              <CabBookingScreen title={title} />
            ) : (
              <div className="flex h-full items-center justify-center bg-[#0f172a] p-6 text-center">
                <p className="text-sm text-white/50">Screenshots coming soon</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {count > 1 ? (
        <div className="mt-4 flex justify-center gap-1.5">
          {screenshots.map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === index ? "w-5 bg-accent" : "w-1.5 bg-white/25",
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );

  if (!floating || reduced) return frame;

  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
    >
      {frame}
    </motion.div>
  );
}
