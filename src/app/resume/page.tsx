import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowLeft, Mail, MapPin } from "lucide-react";
import {
  education,
  experience,
  languages,
  projects,
  resumeSkillGroups,
  siteConfig,
  softSkills,
} from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { PrintButton } from "@/components/ui/PrintButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${siteConfig.name} — React Native Mobile Application Developer.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#e8eef5] px-3 py-6 text-slate-900 sm:px-6 sm:py-10 print:bg-white print:px-0 print:py-0">
      <div className="mx-auto mb-4 flex max-w-[820px] flex-col gap-3 sm:mb-5 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <Button href="/" variant="secondary" className="w-full sm:w-auto">
          <ArrowLeft size={16} />
          Back to portfolio
        </Button>
        <PrintButton />
      </div>

      <article className="cv-sheet mx-auto max-w-[820px] overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_rgba(15,23,42,0.12)] print:max-w-none print:rounded-none print:shadow-none">
        <div className="h-1.5 bg-gradient-to-r from-[#0ea5e9] via-[#22d3ee] to-[#3b82f6] print:h-1" />

        <div className="px-5 py-6 sm:px-8 sm:py-8 md:px-10 md:py-9">
          <header className="flex flex-col gap-5 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
            <div className="min-w-0">
              <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {siteConfig.name}
              </h1>
              <p className="mt-1.5 text-base font-medium text-[#0284c7] sm:text-lg">
                {siteConfig.shortRole}
              </p>
              <p className="mt-2 inline-flex rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-[#0369a1]">
                {siteConfig.experience} Experience
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Android &amp; iOS · {siteConfig.location}
              </p>
            </div>

            <div className="shrink-0 space-y-1.5 text-sm text-slate-600 sm:text-right">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 sm:justify-end hover:text-[#0284c7]"
              >
                <Mail size={14} className="shrink-0 text-[#0ea5e9]" />
                <span className="break-all">{siteConfig.email}</span>
              </a>
              <p className="flex items-center gap-2 sm:justify-end">
                <MapPin size={14} className="shrink-0 text-[#0ea5e9]" />
                {siteConfig.location}
              </p>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 sm:justify-end hover:text-[#0284c7]"
              >
                <LinkedinIcon size={14} className="shrink-0 text-[#0ea5e9]" />
                linkedin.com/in/mihir-maheta-a5313317b
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 sm:justify-end hover:text-[#0284c7]"
              >
                <GithubIcon size={14} className="shrink-0 text-[#0ea5e9]" />
                github.com/Vilen7300
              </a>
            </div>
          </header>

          <section className="mt-6">
            <SectionTitle>Profile</SectionTitle>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {siteConfig.profileSummary}
            </p>
          </section>

          <section className="mt-6">
            <SectionTitle>Experience</SectionTitle>
            <div className="mt-3 space-y-5">
              {experience.map((item) => (
                <div key={`${item.company}-${item.title}`}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#0284c7]">
                        {item.company}
                        <span className="font-normal text-slate-400"> · {item.type}</span>
                      </p>
                    </div>
                    <p className="shrink-0 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{item.location}</p>
                  <ul className="mt-2 space-y-1">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2 text-sm text-slate-600">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0ea5e9]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <SectionTitle>Projects</SectionTitle>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {projects.map((project) => (
                <div
                  key={project.slug}
                  className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0284c7]">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-slate-900 sm:text-base">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {project.overview}
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-slate-500">
                    {project.tech.join(" · ")}
                  </p>
                  {(project.playStore || project.appStore) && (
                    <p className="mt-1.5 text-[11px] text-[#0284c7]">
                      {[
                        project.playStore ? "Google Play" : null,
                        project.appStore ? "App Store" : null,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <SectionTitle>Skills</SectionTitle>
            <div className="mt-3 space-y-2.5">
              {resumeSkillGroups.map((group) => (
                <p key={group.title} className="text-sm text-slate-600">
                  <span className="font-semibold text-slate-800">{group.title}:</span>{" "}
                  {group.skills.join(" · ")}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <SectionTitle>Education</SectionTitle>
            <div className="mt-3 space-y-3">
              {education.map((item) => (
                <div
                  key={item.school}
                  className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {item.degree}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-600">{item.school}</p>
                    <p className="text-xs text-slate-400">{item.location}</p>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {item.period}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <SectionTitle>Languages & soft skills</SectionTitle>
            <p className="mt-2 text-sm text-slate-600">
              <span className="font-semibold text-slate-800">Languages:</span>{" "}
              {languages.map((l) => `${l.name} (${l.level})`).join(", ")}
            </p>
            <ul className="mt-2 space-y-1">
              {softSkills.map((skill) => (
                <li key={skill} className="flex gap-2 text-sm text-slate-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0ea5e9]" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {siteConfig.workingStyle}
            </p>
          </section>
        </div>
      </article>

      <p className="mx-auto mt-4 max-w-[820px] text-center text-xs text-slate-500 print:hidden">
        Download CV saves{" "}
        <span className="font-medium text-slate-700">Mihir-Maheta-Resume.pdf</span> — clean file,
        no browser headers.
      </p>
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-800">
      <span className="rounded-sm bg-[#0ea5e9] px-2 py-0.5 text-white">{children}</span>
      <span className="h-px flex-1 bg-gradient-to-r from-sky-200 to-transparent" />
    </h2>
  );
}
