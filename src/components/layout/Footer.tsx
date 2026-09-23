import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-background-secondary/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-10 text-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-lg font-bold">
            {siteConfig.name}{" "}
            <span className="text-muted">•</span>{" "}
            <span className="gradient-text">React Native Mobile Application Developer</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            Building fast, scalable, and beautiful mobile experiences.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border transition hover:border-accent/50 hover:text-accent"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border transition hover:border-accent/50 hover:text-accent"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={siteConfig.socials.email}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border transition hover:border-accent/50 hover:text-accent"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>

        <p className="text-sm text-muted">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
