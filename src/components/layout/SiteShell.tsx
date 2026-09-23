"use client";

import { usePathname } from "next/navigation";
import { PageLoader } from "@/components/layout/PageLoader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CursorGlow } from "@/components/layout/CursorGlow";
import { BackgroundBlobs } from "@/components/layout/BackgroundBlobs";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import type { ReactNode } from "react";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isResume = pathname?.startsWith("/resume");

  if (isResume) {
    return <main id="main">{children}</main>;
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:inline-flex focus:h-auto focus:w-auto focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B1120] focus:outline-none"
      >
        Skip to content
      </a>
      <PageLoader />
      <ScrollProgress />
      <CursorGlow />
      <BackgroundBlobs />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
