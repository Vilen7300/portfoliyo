"use client";

import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

function StoreButton({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: ReactNode;
}) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-2xl border border-border bg-background-secondary px-4 py-2.5 text-sm font-semibold transition hover:border-accent/40 hover:text-accent hover:shadow-[0_0_28px_rgba(56,189,248,0.18)]"
    >
      {icon}
      {label}
    </a>
  );
}

function PlayStoreIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3.6 1.8c-.3.2-.6.6-.6 1.1v18.2c0 .5.3.9.6 1.1l.1.1 10.2-10.2v-.2L3.7 1.7l-.1.1zm11.4 8.5 2.6-2.6-8.9-5.2 6.3 7.8zm3.2 2.8-2.9-2.9-3.1 3.1 3.1 3.1 2.9-2.9c.8-.7.8-1.8 0-2.4zM5.1 3.3l8.9 5.2-2.6 2.6L5.1 3.3z" />
    </svg>
  );
}

function AppStoreIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.05 12.64c-.02-2.14 1.75-3.17 1.83-3.23-1-1.46-2.56-1.66-3.11-1.68-1.32-.13-2.58.78-3.25.78-.67 0-1.7-.76-2.8-.74-1.44.02-2.77.84-3.51 2.13-1.5 2.6-.38 6.45 1.07 8.56.71 1.03 1.56 2.18 2.68 2.14 1.08-.04 1.49-.7 2.8-.7 1.31 0 1.68.7 2.82.68 1.17-.02 1.91-1.05 2.61-2.09.82-1.2 1.16-2.36 1.18-2.42-.03-.01-2.27-.87-2.29-3.43zM14.86 4.77c.59-.72.99-1.72.88-2.72-.85.03-1.88.57-2.49 1.29-.55.64-1.03 1.67-.9 2.65.95.07 1.92-.48 2.51-1.22z" />
    </svg>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Apps I've built with React Native"
            description="Selected production work — each preview cycles screenshots every 3 seconds."
          />
        </Reveal>

        <div className="mt-14 flex flex-col gap-20 lg:gap-28">
          {projects.map((project, i) => {
            const phoneOnRight = i % 2 === 1;

            return (
              <Reveal key={project.slug} delay={i * 40}>
                <motion.article
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  className={cn(
                    "grid items-center gap-10 lg:gap-16",
                    "lg:grid-cols-2",
                  )}
                >
                  <div
                    className={cn(
                      "flex justify-center",
                      phoneOnRight ? "lg:order-2" : "lg:order-1",
                    )}
                  >
                    <div className="relative">
                      <div
                        className={cn(
                          "pointer-events-none absolute -inset-10 rounded-full blur-3xl",
                          phoneOnRight
                            ? "bg-[radial-gradient(circle,rgba(34,211,238,0.14),transparent_70%)]"
                            : "bg-[radial-gradient(circle,rgba(56,189,248,0.16),transparent_70%)]",
                        )}
                      />
                      <PhoneMockup
                        title={project.title}
                        screenshots={project.screenshots}
                        theme={project.theme ?? "blue"}
                        emptyVariant={project.slug === "epromt" ? "cab" : "default"}
                      />
                    </div>
                  </div>

                  <div
                    className={cn(
                      "relative",
                      phoneOnRight ? "lg:order-1 lg:text-right" : "lg:order-2",
                    )}
                  >
                    <p
                      className={cn(
                        "text-xs font-semibold uppercase tracking-[0.22em] text-accent",
                        phoneOnRight && "lg:ml-auto",
                      )}
                    >
                      {project.subtitle}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                      {project.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-4 max-w-xl text-base leading-relaxed text-muted",
                        phoneOnRight && "lg:ml-auto",
                      )}
                    >
                      {project.overview}
                    </p>

                    <ul
                      className={cn(
                        "mt-6 grid gap-2.5 sm:grid-cols-2",
                        phoneOnRight && "lg:ml-auto",
                      )}
                    >
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className={cn(
                            "flex items-start gap-2 text-sm text-muted",
                            phoneOnRight && "lg:flex-row-reverse lg:text-right",
                          )}
                        >
                          <span className="mt-0.5 text-accent">▹</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className={cn(
                        "mt-6 flex flex-wrap gap-2",
                        phoneOnRight && "lg:justify-end",
                      )}
                    >
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      className={cn(
                        "mt-7 flex flex-wrap gap-3",
                        phoneOnRight && "lg:justify-end",
                      )}
                    >
                      <StoreButton
                        href={project.playStore ?? ""}
                        label="Google Play"
                        icon={<PlayStoreIcon />}
                      />
                      <StoreButton
                        href={project.appStore ?? ""}
                        label="App Store"
                        icon={<AppStoreIcon />}
                      />
                      {project.website ? (
                        <a
                          href={project.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-2xl border border-border px-4 py-2.5 text-sm font-semibold transition hover:border-accent/40 hover:text-accent"
                        >
                          <ExternalLink size={15} />
                          Website
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
