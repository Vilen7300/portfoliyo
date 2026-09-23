import { jsPDF } from "jspdf";
import {
  education,
  experience,
  languages,
  projects,
  resumeSkillGroups,
  siteConfig,
  softSkills,
} from "@/lib/data";

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 12;
const CONTENT_W = PAGE_W - MARGIN * 2;
const ACCENT: [number, number, number] = [14, 165, 233];
const DARK: [number, number, number] = [15, 23, 42];
const MUTED: [number, number, number] = [71, 85, 105];
const LIGHT: [number, number, number] = [100, 116, 139];

function sanitizePdfText(text: string): string {
  return text
    .replace(/\u2192/g, "->") // →
    .replace(/\u2190/g, "<-") // ←
    .replace(/\u2014/g, "-") // —
    .replace(/\u2013/g, "-") // –
    .replace(/\u2022/g, "-") // •
    .replace(/\u00B7/g, "|") // ·
    .replace(/\u00A0/g, " ") // non-breaking space
    .replace(/[\u2018\u2019]/g, "'") // ‘ ’
    .replace(/[\u201C\u201D]/g, '"') // “ ”
    .replace(/\u2026/g, "...") // …
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, ""); // drop unsupported glyphs
}

function wrapText(doc: jsPDF, text: string, maxWidth: number, fontSize: number): string[] {
  doc.setFontSize(fontSize);
  return doc.splitTextToSize(sanitizePdfText(text), maxWidth);
}

function write(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  options?: Parameters<jsPDF["text"]>[3],
) {
  doc.text(sanitizePdfText(text), x, y, options);
}

export function downloadResumePdf() {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  let y = MARGIN;

  const ensureSpace = (needed: number) => {
    if (y + needed > PAGE_H - MARGIN) {
      doc.addPage();
      y = MARGIN;
    }
  };

  const sectionTitle = (title: string) => {
    ensureSpace(10);
    y += 2.5;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    const label = title.toUpperCase();
    const boxW = doc.getTextWidth(label) + 5;
    doc.setFillColor(...ACCENT);
    doc.roundedRect(MARGIN, y, boxW, 5.5, 1, 1, "F");
    doc.setTextColor(255, 255, 255);
    doc.text(sanitizePdfText(label), MARGIN + 2.5, y + 3.8);
    y += 9;
  };

  // Accent bar
  doc.setFillColor(...ACCENT);
  doc.rect(0, 0, PAGE_W, 2.5, "F");
  y = 11;

  // Header
  doc.setTextColor(...DARK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  write(doc, siteConfig.name, MARGIN, y);
  y += 6.5;

  doc.setTextColor(...ACCENT);
  doc.setFontSize(10.5);
  write(doc, siteConfig.shortRole, MARGIN, y);
  y += 5;

  doc.setTextColor(...MUTED);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  write(
    doc,
    `${siteConfig.experience} Experience  |  Android & iOS  |  ${siteConfig.location}`,
    MARGIN,
    y,
  );
  y += 4.5;

  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  write(doc, `${siteConfig.email}  |  ${siteConfig.location}`, MARGIN, y);
  y += 3.5;
  doc.setTextColor(...ACCENT);
  doc.setFontSize(7.5);
  doc.textWithLink("linkedin.com/in/mihir-maheta-a5313317b", MARGIN, y, {
    url: siteConfig.socials.linkedin,
  });
  y += 3.2;
  doc.textWithLink("github.com/Vilen7300", MARGIN, y, {
    url: siteConfig.socials.github,
  });

  y += 3.5;
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.35);
  doc.line(MARGIN, y, PAGE_W - MARGIN, y);
  y += 1.5;

  // Profile
  sectionTitle("Profile");
  doc.setTextColor(...MUTED);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const profileLines = wrapText(doc, siteConfig.profileSummary, CONTENT_W, 9);
  ensureSpace(profileLines.length * 3.8 + 2);
  doc.text(profileLines, MARGIN, y);
  y += profileLines.length * 3.8 + 1;

  // Experience
  sectionTitle("Experience");
  for (const item of experience) {
    ensureSpace(24);
    doc.setTextColor(...DARK);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    write(doc, item.title, MARGIN, y);
    doc.setTextColor(...LIGHT);
    doc.setFontSize(7.5);
    write(doc, item.period, PAGE_W - MARGIN, y, { align: "right" });
    y += 4;

    doc.setTextColor(...ACCENT);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    write(doc, `${item.company}  |  ${item.type}`, MARGIN, y);
    y += 3.5;

    doc.setTextColor(...LIGHT);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    write(doc, item.location, MARGIN, y);
    y += 4;

    for (const highlight of item.highlights) {
      const lines = wrapText(doc, highlight, CONTENT_W - 4, 8.5);
      ensureSpace(lines.length * 3.6 + 1);
      doc.setFillColor(...ACCENT);
      doc.circle(MARGIN + 1, y - 1, 0.6, "F");
      doc.setTextColor(...MUTED);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.text(lines, MARGIN + 3.5, y);
      y += lines.length * 3.6 + 0.6;
    }
    y += 2.5;
  }

  // Projects
  sectionTitle("Projects");
  for (const project of projects) {
    const overviewLines = wrapText(doc, project.overview, CONTENT_W, 8);
    ensureSpace(14 + overviewLines.length * 3.4);

    doc.setTextColor(...ACCENT);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    write(doc, project.subtitle.toUpperCase(), MARGIN, y);
    y += 3.3;

    doc.setTextColor(...DARK);
    doc.setFontSize(9.5);
    write(doc, project.title, MARGIN, y);
    y += 3.6;

    doc.setTextColor(...MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(overviewLines, MARGIN, y);
    y += overviewLines.length * 3.4 + 0.8;

    doc.setTextColor(...LIGHT);
    doc.setFontSize(7.5);
    write(doc, project.tech.join("  |  "), MARGIN, y);
    y += 3.2;

    const stores = [
      project.playStore ? "Google Play" : null,
      project.appStore ? "App Store" : null,
    ].filter(Boolean);
    if (stores.length) {
      doc.setTextColor(...ACCENT);
      doc.setFontSize(7);
      write(doc, `Links: ${stores.join("  |  ")}`, MARGIN, y);
      y += 3.2;
    }
    y += 2;
  }

  // Skills
  sectionTitle("Skills");
  for (const group of resumeSkillGroups) {
    ensureSpace(8);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...DARK);
    write(doc, `${group.title}:`, MARGIN, y);
    const titleW = doc.getTextWidth(`${group.title}: `);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...MUTED);
    const rest = wrapText(doc, group.skills.join(" | "), CONTENT_W - titleW, 8.5);
    write(doc, rest[0] ?? "", MARGIN + titleW, y);
    y += 3.6;
    for (let i = 1; i < rest.length; i += 1) {
      write(doc, rest[i], MARGIN + titleW, y);
      y += 3.6;
    }
    y += 0.8;
  }

  // Education
  sectionTitle("Education");
  for (const item of education) {
    ensureSpace(12);
    doc.setTextColor(...DARK);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    write(doc, item.degree, MARGIN, y);
    doc.setTextColor(...LIGHT);
    doc.setFontSize(7.5);
    write(doc, item.period, PAGE_W - MARGIN, y, { align: "right" });
    y += 4;
    doc.setTextColor(...MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    write(doc, item.school, MARGIN, y);
    y += 3.5;
    doc.setTextColor(...LIGHT);
    doc.setFontSize(7.5);
    write(doc, item.location, MARGIN, y);
    y += 5;
  }

  // Languages & soft skills
  sectionTitle("Languages & Soft Skills");
  doc.setTextColor(...MUTED);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  const langLine = `Languages: ${languages.map((l) => `${l.name} (${l.level})`).join(", ")}`;
  const langLines = wrapText(doc, langLine, CONTENT_W, 8.5);
  ensureSpace(langLines.length * 3.6 + softSkills.length * 3.8 + 10);
  doc.text(langLines, MARGIN, y);
  y += langLines.length * 3.6 + 1.5;

  for (const skill of softSkills) {
    const lines = wrapText(doc, skill, CONTENT_W - 4, 8.5);
    doc.setFillColor(...ACCENT);
    doc.circle(MARGIN + 1, y - 1, 0.55, "F");
    doc.setTextColor(...MUTED);
    doc.text(lines, MARGIN + 3.5, y);
    y += lines.length * 3.5 + 0.5;
  }

  y += 2;
  doc.setTextColor(...MUTED);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  const styleLines = wrapText(doc, siteConfig.workingStyle, CONTENT_W, 8);
  ensureSpace(styleLines.length * 3.5 + 2);
  doc.text(styleLines, MARGIN, y);

  doc.save("Mihir-Maheta-Resume.pdf");
}
