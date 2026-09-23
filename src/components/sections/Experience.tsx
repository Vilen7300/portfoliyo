"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { GraduationCap, Briefcase, Rocket, Navigation2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useInView } from "@/hooks/useInView";
import { education, experience } from "@/lib/data";
import { cn } from "@/lib/utils";

type RoadStop = {
  id: string;
  kind: "education" | "role";
  title: string;
  subtitle: string;
  period: string;
  location: string;
  description: string;
  highlights: readonly string[];
  icon: typeof Briefcase;
};

const HOLD_MS = 5000;
const TRAVEL_MS = 1600;

export function Experience() {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.25 });
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [traveling, setTraveling] = useState(false);
  const [autoKey, setAutoKey] = useState(0);
  const startIndexRef = useRef(0);

  const stops: RoadStop[] = useMemo(() => {
    const edu = education[0];
    const roles = [...experience].reverse();

    return [
      {
        id: "education",
        kind: "education" as const,
        title: edu.degree,
        subtitle: edu.school,
        period: edu.period,
        location: edu.location,
        description:
          "Built a strong foundation in computer engineering while preparing for professional software and mobile development.",
        highlights: [
          "Computer Engineering coursework and fundamentals",
          "Problem-solving and engineering mindset",
          "Ready for real-world product development",
        ],
        icon: GraduationCap,
      },
      ...roles.map((role, i) => ({
        id: `${role.company}-${role.title}`,
        kind: "role" as const,
        title: role.title,
        subtitle: `${role.company} · ${role.type}`,
        period: role.period,
        location: role.location,
        description: role.description,
        highlights: role.highlights,
        icon: i === roles.length - 1 ? Rocket : Briefcase,
      })),
    ];
  }, []);

  const positionOf = (i: number) => i / Math.max(stops.length - 1, 1);

  useEffect(() => {
    if (!inView) return;

    if (reduced) {
      setProgress(1);
      setActive(stops.length - 1);
      setTraveling(false);
      return;
    }

    let cancelled = false;
    let frame = 0;
    const timers: number[] = [];

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
    };

    const travelTo = (from: number, to: number, onDone: () => void) => {
      const startPos = positionOf(from);
      const endPos = positionOf(to);
      const start = performance.now();
      setTraveling(true);

      const tick = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, (now - start) / TRAVEL_MS);
        const eased = 1 - Math.pow(1 - t, 3);
        setProgress(startPos + (endPos - startPos) * eased);

        if (t < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          setTraveling(false);
          onDone();
        }
      };

      frame = requestAnimationFrame(tick);
    };

    const runFrom = (index: number) => {
      if (cancelled) return;
      setActive(index);
      setProgress(positionOf(index));
      setTraveling(false);

      schedule(() => {
        if (cancelled) return;
        const next = index + 1;

        if (next >= stops.length) {
          schedule(() => {
            setProgress(0);
            setActive(0);
            schedule(() => runFrom(0), 500);
          }, HOLD_MS);
          return;
        }

        travelTo(index, next, () => runFrom(next));
      }, HOLD_MS);
    };

    runFrom(startIndexRef.current);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [inView, reduced, stops.length, autoKey]);

  const jumpTo = (i: number) => {
    startIndexRef.current = i;
    setActive(i);
    setProgress(positionOf(i));
    setTraveling(false);
    setAutoKey((k) => k + 1);
  };

  const current = stops[active];
  const Icon = current.icon;

  return (
    <section id="experience" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-64 w-[70%] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Career roadmap"
            description="Follow the path forward — from education to internship to shipping production mobile apps."
          />
        </Reveal>

        <div ref={ref} className="mx-auto max-w-5xl">
          <div className="relative px-2 pt-6 sm:px-8 sm:pt-10">
            <div className="relative h-40 sm:h-44">
              <div className="absolute left-0 right-0 top-[42%] h-3 -translate-y-1/2 overflow-hidden rounded-full bg-[#0a1424] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                <div className="absolute inset-y-[5px] left-0 right-0 border-y border-dashed border-white/15" />
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent/80 via-highlight to-accent-secondary"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>

              <motion.div
                className="absolute top-[42%] z-20 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${Math.min(progress, 1) * 100}%` }}
              >
                <div className="relative">
                  <motion.span
                    className="absolute right-full top-1/2 mr-1 h-1.5 origin-right -translate-y-1/2 rounded-full bg-gradient-to-l from-accent to-transparent"
                    animate={{
                      width: traveling ? 28 : 10,
                      opacity: traveling ? 0.9 : 0.35,
                    }}
                    transition={{ duration: 0.25 }}
                  />
                  <motion.span
                    className="absolute -inset-4 rounded-full bg-accent/35 blur-md"
                    animate={{
                      scale: traveling ? [1, 1.25, 1] : [1, 1.08, 1],
                      opacity: traveling ? [0.55, 0.9, 0.55] : [0.35, 0.55, 0.35],
                    }}
                    transition={{ duration: traveling ? 0.55 : 1.8, repeat: Infinity }}
                  />
                  <motion.div
                    className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-accent to-accent-secondary text-[#041018] shadow-[0_0_28px_rgba(56,189,248,0.65)]"
                    animate={{
                      rotate: traveling ? [90, 100, 90] : 90,
                      y: traveling ? [0, -2, 0] : [0, -1, 0],
                    }}
                    transition={{
                      duration: traveling ? 0.45 : 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Navigation2 size={18} fill="currentColor" />
                  </motion.div>
                </div>
              </motion.div>

              <div className="absolute inset-x-0 top-0 flex justify-between">
                {stops.map((stop, i) => {
                  const unlocked = progress >= positionOf(i) - 0.001;
                  const isActive = i === active && !traveling;
                  const StopIcon = stop.icon;

                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => jumpTo(i)}
                      className="group relative flex w-28 flex-col items-center sm:w-40"
                    >
                      <motion.div
                        animate={{
                          scale: isActive ? 1.08 : 1,
                          y: isActive ? -2 : 0,
                        }}
                        className={cn(
                          "relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border transition sm:h-14 sm:w-14",
                          unlocked
                            ? "border-accent/50 bg-card text-accent shadow-[0_0_28px_rgba(56,189,248,0.25)]"
                            : "border-white/10 bg-background-secondary text-white/30",
                          isActive && "border-accent text-accent",
                        )}
                      >
                        <StopIcon size={20} />
                      </motion.div>

                      <p
                        className={cn(
                          "mt-14 text-center text-[10px] font-semibold uppercase tracking-[0.14em] sm:mt-16 sm:text-[11px]",
                          unlocked ? "text-accent" : "text-white/30",
                        )}
                      >
                        {stop.kind === "education"
                          ? "Start"
                          : i === stops.length - 1
                            ? "Now"
                            : "Next"}
                      </p>
                      <p
                        className={cn(
                          "mt-1 line-clamp-2 text-center text-xs font-medium sm:text-sm",
                          isActive ? "text-foreground" : "text-muted",
                        )}
                      >
                        {stop.kind === "education"
                          ? "Education"
                          : stop.subtitle.split(" · ")[0]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-10 sm:mt-14">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduced ? false : { opacity: 0, y: 18, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduced ? undefined : { opacity: 0, y: -12, filter: "blur(4px)" }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="surface-card relative overflow-hidden p-6 sm:p-8"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                        <Icon size={18} />
                      </span>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                        {current.period}
                      </p>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {current.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted sm:text-base">{current.subtitle}</p>
                    <p className="mt-1 text-xs text-muted/80">{current.location}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                      {current.description}
                    </p>
                  </div>

                  <ul className="grid flex-1 gap-2 sm:grid-cols-1 lg:max-w-md">
                    {current.highlights.map((h, i) => (
                      <motion.li
                        key={h}
                        initial={reduced ? false : { opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.06 }}
                        className="rounded-2xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground/90"
                      >
                        <span className="mr-2 text-accent">▹</span>
                        {h}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-6 flex items-center gap-2">
                  {stops.map((stop, i) => (
                    <button
                      key={stop.id}
                      type="button"
                      aria-label={`Show ${stop.title}`}
                      onClick={() => jumpTo(i)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        i === active ? "w-8 bg-accent" : "w-2 bg-white/20 hover:bg-white/35",
                      )}
                    />
                  ))}
                  <p className="ml-auto text-xs text-muted">
                    {traveling ? "Moving…" : `Paused · Step ${active + 1} of ${stops.length}`}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
