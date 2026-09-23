"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

const appMeta = [
  {
    slug: "hey-couriers",
    name: "Hey Couriers",
    logo: "/logos/hey-couriers.png",
    glow: "rgba(249, 115, 22, 0.4)",
    accent: "#fb923c",
    rotate: -7,
  },
  {
    slug: "outdoorx",
    name: "OutdoorX",
    logo: "/logos/outdoorx.png",
    glow: "rgba(56, 189, 248, 0.45)",
    accent: "#38bdf8",
    rotate: 2,
  },
  {
    slug: "vibegreet",
    name: "Vibegreet",
    logo: "/logos/vibegreet.png",
    glow: "rgba(74, 222, 128, 0.35)",
    accent: "#4ade80",
    rotate: 8,
  },
] as const;

const codeSnippets = [
  "npx react-native run-android",
  "const App = () => <Home />",
  "await upload.build('aab')",
  "ship({ store: 'play' })",
];

type Phase = "star" | "reveal" | "hold";

const STAR_MS = 700;
const REVEAL_MS = 900;
const HOLD_MS = 1600;
const STEP_MS = STAR_MS + REVEAL_MS + HOLD_MS;

function PlayStoreIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3.6 1.8c-.3.2-.6.6-.6 1.1v18.2c0 .5.3.9.6 1.1l.1.1 10.2-10.2v-.2L3.7 1.7l-.1.1zm11.4 8.5 2.6-2.6-8.9-5.2 6.3 7.8zm3.2 2.8-2.9-2.9-3.1 3.1 3.1 3.1 2.9-2.9c.8-.7.8-1.8 0-2.4zM5.1 3.3l8.9 5.2-2.6 2.6L5.1 3.3z" />
    </svg>
  );
}

function AppStoreIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.05 12.64c-.02-2.14 1.75-3.17 1.83-3.23-1-1.46-2.56-1.66-3.11-1.68-1.32-.13-2.58.78-3.25.78-.67 0-1.7-.76-2.8-.74-1.44.02-2.77.84-3.51 2.13-1.5 2.6-.38 6.45 1.07 8.56.71 1.03 1.56 2.18 2.68 2.14 1.08-.04 1.49-.7 2.8-.7 1.31 0 1.68.7 2.82.68 1.17-.02 1.91-1.05 2.61-2.09.82-1.2 1.16-2.36 1.18-2.42-.03-.01-2.27-.87-2.29-3.43zM14.86 4.77c.59-.72.99-1.72.88-2.72-.85.03-1.88.57-2.49 1.29-.55.64-1.03 1.67-.9 2.65.95.07 1.92-.48 2.51-1.22z" />
    </svg>
  );
}

export function HeroVisual() {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState<boolean[]>([false, false, false]);
  const [phase, setPhase] = useState<Phase>("star");
  const [codeLine, setCodeLine] = useState(0);
  const [typed, setTyped] = useState("");
  const [starKey, setStarKey] = useState(0);
  const [pickerSlug, setPickerSlug] = useState<string | null>(null);

  const apps = useMemo(
    () =>
      appMeta.map((meta) => {
        const project = projects.find((p) => p.slug === meta.slug);
        return {
          ...meta,
          playStore: project?.playStore ?? "",
          appStore: project?.appStore ?? "",
        };
      }),
    [],
  );

  const active = apps[activeIndex];
  const pickerApp = apps.find((app) => app.slug === pickerSlug) ?? null;

  useEffect(() => {
    if (reduced) {
      setRevealed([true, true, true]);
      setPhase("hold");
      return;
    }

    let cancelled = false;
    const timeoutIds: number[] = [];

    const schedule = (fn: () => void, ms: number) => {
      if (cancelled) return;
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timeoutIds.push(id);
    };

    const startStep = (index: number) => {
      if (cancelled) return;
      setActiveIndex(index);
      setPhase("star");
      setStarKey((k) => k + 1);
      setRevealed((prev) => {
        const next = [...prev];
        if (index === 0) return [false, false, false];
        next[index] = false;
        return next;
      });

      schedule(() => {
        setPhase("reveal");
        setRevealed((prev) => {
          const next = [...prev];
          next[index] = true;
          return next;
        });
      }, STAR_MS);

      schedule(() => setPhase("hold"), STAR_MS + REVEAL_MS);

      schedule(() => {
        startStep((index + 1) % apps.length);
      }, STEP_MS);
    };

    startStep(0);

    return () => {
      cancelled = true;
      timeoutIds.forEach((id) => window.clearTimeout(id));
    };
  }, [reduced, apps.length]);

  useEffect(() => {
    if (reduced) {
      setTyped(codeSnippets[0]);
      return;
    }

    const full = codeSnippets[codeLine];
    setTyped("");
    let i = 0;
    const typeId = window.setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) window.clearInterval(typeId);
    }, 32);

    const nextId = window.setTimeout(() => {
      setCodeLine((c) => (c + 1) % codeSnippets.length);
    }, full.length * 32 + 1400);

    return () => {
      window.clearInterval(typeId);
      window.clearTimeout(nextId);
    };
  }, [codeLine, reduced]);

  const openStore = (url: string) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
    setPickerSlug(null);
  };

  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div
        className="pointer-events-none absolute -inset-10 rounded-full blur-3xl transition-colors duration-700"
        style={{ background: active.glow }}
      />

      <div className="relative z-10 mx-auto flex h-[210px] items-end justify-center gap-3 sm:h-[230px] sm:gap-4">
        {apps.map((app, i) => {
          const isActive = i === activeIndex;
          const showLogo = revealed[i];
          const offsets = ["mb-1", "mb-5", "mb-0"];
          const hasStores = Boolean(app.playStore || app.appStore);

          return (
            <motion.button
              key={app.name}
              type="button"
              aria-label={`Open ${app.name} store links`}
              onClick={() => {
                if (hasStores) setPickerSlug(app.slug);
              }}
              className={cn(
                "relative w-[100px] text-left sm:w-[112px]",
                offsets[i],
                hasStores ? "cursor-pointer" : "cursor-default",
              )}
              animate={{
                y: reduced ? 0 : isActive && phase !== "star" ? -8 : 0,
                scale: isActive ? 1.08 : 0.9,
                opacity: isActive || showLogo ? 1 : 0.45,
                rotate: app.rotate,
                zIndex: isActive ? 6 : 2,
              }}
              whileHover={hasStores ? { scale: isActive ? 1.12 : 0.96 } : undefined}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <div
                className="absolute -inset-4 rounded-[2rem] blur-2xl transition-opacity duration-500"
                style={{
                  background: app.glow,
                  opacity: isActive ? 0.85 : showLogo ? 0.35 : 0.12,
                }}
              />

              <div
                className={cn(
                  "relative overflow-hidden rounded-[1.4rem] border p-[2px] shadow-[0_20px_40px_rgba(0,0,0,0.45)]",
                  isActive ? "border-white/25" : "border-white/10",
                )}
                style={{
                  background: `linear-gradient(165deg, ${app.accent}40, #020617 60%)`,
                }}
              >
                <div className="rounded-[1.25rem] bg-[#020617]">
                  <div className="flex items-center justify-between px-2.5 pt-2">
                    <span
                      className="truncate text-[8px] font-semibold uppercase tracking-[0.12em]"
                      style={{ color: app.accent }}
                    >
                      {app.name}
                    </span>
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: app.accent }}
                    />
                  </div>

                  <div className="relative m-1.5 flex h-[120px] items-center justify-center overflow-hidden rounded-[1rem] bg-black/50 sm:h-[132px]">
                    <AnimatePresence mode="wait">
                      {showLogo ? (
                        <motion.div
                          key="logo"
                          initial={reduced ? false : { opacity: 0, scale: 0.35 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.6 }}
                          transition={{ type: "spring", stiffness: 300, damping: 18 }}
                          className="relative h-12 w-12 overflow-hidden rounded-xl border border-white/10 shadow-lg sm:h-14 sm:w-14"
                        >
                          <Image
                            src={app.logo}
                            alt={`${app.name} logo`}
                            fill
                            className="object-cover"
                            sizes="56px"
                            priority
                          />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="empty"
                          className="h-9 w-9 rounded-full border border-dashed border-white/15"
                          animate={
                            reduced
                              ? undefined
                              : { opacity: [0.2, 0.45, 0.2], scale: [0.95, 1, 0.95] }
                          }
                          transition={{ duration: 1.6, repeat: Infinity }}
                        />
                      )}
                    </AnimatePresence>

                    {isActive && phase === "star" && !reduced ? (
                      <motion.div
                        key={starKey}
                        className="pointer-events-none absolute z-20"
                        initial={{
                          left: "50%",
                          top: "-80%",
                          scale: 0.35,
                          opacity: 0,
                          x: "-50%",
                        }}
                        animate={{
                          top: ["-80%", "18%", "44%"],
                          scale: [0.35, 1.4, 0.15],
                          opacity: [0, 1, 0],
                          rotate: [0, 140, 240],
                        }}
                        transition={{ duration: STAR_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <svg width="28" height="28" viewBox="0 0 24 24" fill={app.accent}>
                          <path d="M12 2l2.4 7.2H22l-6 4.8 2.3 7L12 16.8 5.7 21l2.3-7-6-4.8h7.6L12 2z" />
                        </svg>
                        <div
                          className="absolute inset-0 rounded-full blur-md"
                          style={{ background: app.accent, opacity: 0.55 }}
                        />
                      </motion.div>
                    ) : null}

                    {isActive && phase === "reveal" && !reduced ? (
                      <motion.div
                        className="pointer-events-none absolute inset-0"
                        initial={{ opacity: 0.75 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 0.55 }}
                        style={{
                          background: `radial-gradient(circle, ${app.accent}88, transparent 65%)`,
                        }}
                      />
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="relative z-0 -mt-1">
        <div className="mx-auto w-[92%]">
          <div className="overflow-hidden rounded-t-2xl border border-b-0 border-white/15 bg-[#111827] p-2 pt-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className="h-2 w-2 rounded-full bg-[#f87171]/80" />
              <span className="h-2 w-2 rounded-full bg-[#fbbf24]/80" />
              <span className="h-2 w-2 rounded-full bg-[#34d399]/80" />
              <span className="ml-2 rounded bg-white/5 px-2 py-0.5 text-[9px] text-white/40">
                terminal — mihir@mac
              </span>
            </div>

            <div className="min-h-[118px] rounded-xl border border-white/8 bg-[#020617] p-3 font-mono text-[11px] leading-relaxed sm:min-h-[126px] sm:text-xs">
              <p className="text-white/35">
                <span className="text-accent">mihir</span>
                <span className="text-white/25"> in </span>
                <span className="text-highlight">~/apps</span>
              </p>
              <p className="mt-1.5 text-muted">
                <span className="text-accent-secondary">❯ </span>
                <span className="text-foreground">{typed}</span>
                {!reduced ? (
                  <motion.span
                    className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] bg-accent"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                ) : null}
              </p>
              <motion.p
                key={`${active.name}-${phase}`}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-3 text-[10px] text-white/35"
              >
                → deploying{" "}
                <span style={{ color: active.accent }}>{active.name}</span>
                {phase === "star" ? " …" : phase === "reveal" ? " ✓ logo locked" : " ✓ live"}
              </motion.p>
              <p className="mt-2 text-[10px] text-white/30">tap a phone → Android / iOS</p>
            </div>
          </div>

          <div className="relative mx-auto h-3 w-full rounded-b-md bg-gradient-to-b from-[#1e293b] to-[#0f172a]">
            <div className="absolute left-1/2 top-1 h-1 w-16 -translate-x-1/2 rounded-full bg-white/10" />
          </div>
          <div className="mx-auto h-2 w-[106%] -translate-x-[3%] rounded-b-2xl bg-gradient-to-b from-[#334155] to-[#1e293b] shadow-[0_12px_30px_rgba(0,0,0,0.35)]" />
        </div>

        <div className="mx-auto mt-3 h-px w-[70%] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

        <div className="mt-3 flex items-center justify-center gap-2">
          {apps.map((app, i) => (
            <span
              key={app.name}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === activeIndex ? "w-5" : "w-1.5 bg-white/20",
              )}
              style={i === activeIndex ? { background: active.accent } : undefined}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {pickerApp ? (
          <motion.div
            className="absolute inset-0 z-50 flex items-end justify-center p-3 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="Close store picker"
              className="absolute inset-0 rounded-[1.5rem] bg-black/55 backdrop-blur-sm"
              onClick={() => setPickerSlug(null)}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Open ${pickerApp.name}`}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="relative w-full max-w-[320px] overflow-hidden rounded-3xl border border-white/15 bg-[#0b1220] p-4 shadow-[0_25px_60px_rgba(0,0,0,0.55)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-11 w-11 overflow-hidden rounded-xl border border-white/10">
                    <Image
                      src={pickerApp.logo}
                      alt={`${pickerApp.name} logo`}
                      fill
                      className="object-cover"
                      sizes="44px"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                      Open app
                    </p>
                    <p className="mt-0.5 font-display text-lg font-semibold">{pickerApp.name}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPickerSlug(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-muted hover:text-foreground"
                  aria-label="Close"
                >
                  <X size={14} />
                </button>
              </div>

              <p className="mt-3 text-sm text-muted">Choose a platform:</p>

              <div className="mt-3 grid gap-2">
                {pickerApp.playStore ? (
                  <button
                    type="button"
                    onClick={() => openStore(pickerApp.playStore)}
                    className="inline-flex items-center gap-3 rounded-2xl border border-border bg-background/50 px-4 py-3 text-left transition hover:border-accent/40 hover:bg-accent/10"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <PlayStoreIcon />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">Android</span>
                      <span className="block text-xs text-muted">Open on Google Play</span>
                    </span>
                  </button>
                ) : null}

                {pickerApp.appStore ? (
                  <button
                    type="button"
                    onClick={() => openStore(pickerApp.appStore)}
                    className="inline-flex items-center gap-3 rounded-2xl border border-border bg-background/50 px-4 py-3 text-left transition hover:border-accent/40 hover:bg-accent/10"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <AppStoreIcon />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">iOS</span>
                      <span className="block text-xs text-muted">Open on App Store</span>
                    </span>
                  </button>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
