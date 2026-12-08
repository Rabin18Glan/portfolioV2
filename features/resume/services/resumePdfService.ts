import type jsPDF from "jspdf";
import type { ResumeData } from "@/lib/data/resume-data";
import {
  PDF_COLORS,
  PdfLayoutEngine,
  sanitizePdfText,
  type InlineRun,
} from "./pdfLayoutEngine";

function buildContactGroups(resume: ResumeData): InlineRun[][] {
  const groups: InlineRun[][] = [];

  if (resume.email?.trim()) {
    groups.push([
      { text: "Email: ", bold: true, color: PDF_COLORS.inkPrimary },
      {
        text: resume.email.trim(),
        color: PDF_COLORS.link,
        url: `mailto:${resume.email.trim()}`,
      },
    ]);
  }

  if (resume.phone?.trim()) {
    const cleanPhone = resume.phone.trim();
    groups.push([
      { text: "Phone: ", bold: true, color: PDF_COLORS.inkPrimary },
      {
        text: cleanPhone,
        color: PDF_COLORS.link,
        url: `tel:${cleanPhone.replace(/\s+/g, "")}`,
      },
    ]);
  }

  if (resume.linkedin_url?.trim()) {
    groups.push([
      {
        text: "LinkedIn",
        bold: true,
        color: PDF_COLORS.link,
        url: resume.linkedin_url.trim(),
      },
    ]);
  }

  if (resume.github_url?.trim()) {
    groups.push([
      {
        text: "GitHub",
        bold: true,
        color: PDF_COLORS.link,
        url: resume.github_url.trim(),
      },
    ]);
  }

  if (resume.portfolio_url?.trim()) {
    groups.push([
      {
        text: "Portfolio",
        bold: true,
        color: PDF_COLORS.link,
        url: resume.portfolio_url.trim(),
      },
    ]);
  }

  return groups;
}

function renderHeader(layout: PdfLayoutEngine, resume: ResumeData) {
  layout.drawWrappedText((resume.name || "").toUpperCase(), {
    sizePt: 20,
    style: "bold",
    color: PDF_COLORS.inkPrimary,
    lineHeightMm: 7.4,
  });

  if (resume.title?.trim()) {
    layout.drawWrappedText(resume.title, {
      sizePt: 10.5,
      style: "bold",
      color: PDF_COLORS.inkSecondary,
      lineHeightMm: 4.8,
    });
  }

  if (resume.location?.trim()) {
    layout.drawWrappedText(resume.location, {
      sizePt: 8.6,
      color: PDF_COLORS.inkMuted,
      lineHeightMm: 4.2,
    });
  }

  const contactGroups = buildContactGroups(resume);
  if (contactGroups.length > 0) {
    layout.advance(0.6);
    layout.drawContactRuns(contactGroups, { sizePt: 8.5, lineHeightMm: 4.0 });
  }

  layout.advance(1.2);
  layout.drawRule(0.55, PDF_COLORS.rule);
  layout.advance(5.5);
}

function renderSummary(layout: PdfLayoutEngine, summary: string) {
  const paragraphs = (summary || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) return;

  layout.drawSectionHeading("Professional Summary", 16);

  paragraphs.forEach((paragraph, index) => {
    layout.drawWrappedText(paragraph, {
      sizePt: 9.1,
      color: PDF_COLORS.inkBody,
      lineHeightMm: 4.2,
    });
    if (index < paragraphs.length - 1) {
      layout.advance(1.8);
    }
  });

  layout.advance(4.2);
}

function renderSkills(layout: PdfLayoutEngine, resume: ResumeData) {
  const skills = Array.isArray(resume.skills) ? resume.skills : [];
  if (skills.length === 0) return;

  layout.drawSectionHeading("Technical Skills", 14);

  skills.forEach((skill) => {
    layout.drawLabeledParagraph(skill.category, skill.items, {
      sizePt: 9.0,
      lineHeightMm: 4.1,
    });
    layout.advance(0.8);
  });

  layout.advance(3.6);
}

function renderExperience(layout: PdfLayoutEngine, resume: ResumeData) {
  const experience = Array.isArray(resume.experience) ? resume.experience : [];
  if (experience.length === 0) return;

  layout.drawSectionHeading("Professional Experience", 20);

  experience.forEach((exp, index) => {
    const bullets = Array.isArray(exp.bullets) ? exp.bullets : [];
    const bulletHeight = layout.measureBulletListHeight(bullets, {
      sizePt: 8.9,
      lineHeightMm: 4.0,
      itemGapMm: 0.7,
    });
    layout.keepBlockTogether(9.0 + bulletHeight);
    layout.ensureSpace(16);

    layout.drawSplitRow({
      leftText: exp.company,
      leftSizePt: 9.8,
      leftStyle: "bold",
      leftColor: PDF_COLORS.inkPrimary,
      rightText: exp.period,
      rightSizePt: 8.4,
      rightStyle: "normal",
      rightColor: PDF_COLORS.inkMuted,
      lineHeightMm: 4.2,
    });

    layout.drawSplitRow({
      leftText: exp.role,
      leftSizePt: 8.9,
      leftStyle: "bold",
      leftColor: PDF_COLORS.inkSecondary,
      rightText: exp.location,
      rightSizePt: 8.3,
      rightStyle: "normal",
      rightColor: PDF_COLORS.inkSubtle,
      lineHeightMm: 4.0,
    });

    layout.advance(0.6);

    if (bullets.length > 0) {
      layout.drawBulletList(bullets, {
        sizePt: 8.9,
        lineHeightMm: 4.0,
        itemGapMm: 0.7,
      });
    }

    if (index < experience.length - 1) {
      layout.advance(2.4);
    }
  });

  layout.advance(3.6);
}

function renderProjects(layout: PdfLayoutEngine, resume: ResumeData) {
  const projects = Array.isArray(resume.projects) ? resume.projects : [];
  if (projects.length === 0) return;

  layout.drawSectionHeading("Selected Projects", 20);

  projects.forEach((proj, index) => {
    const bullets = Array.isArray(proj.bullets) ? proj.bullets : [];
    const bulletHeight = layout.measureBulletListHeight(bullets, {
      sizePt: 8.9,
      lineHeightMm: 4.0,
      itemGapMm: 0.7,
    });
    const techHeight = proj.technologies?.trim() ? 4.5 : 0;
    layout.keepBlockTogether(4.5 + techHeight + bulletHeight);
    layout.ensureSpace(16);

    layout.drawSplitRow({
      leftText: proj.title,
      leftSizePt: 9.8,
      leftStyle: "bold",
      leftColor: PDF_COLORS.inkPrimary,
      leftSuffix: proj.subtitle,
      leftSuffixColor: PDF_COLORS.inkMuted,
      rightText: proj.url ? "View Project" : undefined,
      rightSizePt: 8.4,
      rightStyle: "bold",
      rightColor: PDF_COLORS.link,
      rightUrl: proj.url,
      lineHeightMm: 4.3,
    });

    if (proj.technologies?.trim()) {
      layout.drawLabeledParagraph("Technologies", proj.technologies, {
        sizePt: 8.6,
        lineHeightMm: 3.9,
        labelColor: PDF_COLORS.inkPrimary,
        bodyColor: PDF_COLORS.inkSecondary,
      });
      layout.advance(0.6);
    }

    if (bullets.length > 0) {
      layout.drawBulletList(bullets, {
        sizePt: 8.9,
        lineHeightMm: 4.0,
        itemGapMm: 0.7,
      });
    }

    if (index < projects.length - 1) {
      layout.advance(2.4);
    }
  });

  layout.advance(3.6);
}

function renderEducation(layout: PdfLayoutEngine, resume: ResumeData) {
  const education = Array.isArray(resume.education) ? resume.education : [];
  if (education.length === 0) return;

  layout.drawSectionHeading("Education", 12);

  education.forEach((edu, index) => {
    layout.ensureSpace(10);

    layout.drawSplitRow({
      leftText: edu.degree,
      leftSizePt: 9.5,
      leftStyle: "bold",
      leftColor: PDF_COLORS.inkPrimary,
      rightText: edu.period,
      rightSizePt: 8.4,
      rightStyle: "normal",
      rightColor: PDF_COLORS.inkMuted,
      lineHeightMm: 4.2,
    });

    let institutionLine = edu.institution || "";
    if (edu.details?.trim()) {
      institutionLine = `${institutionLine} (${edu.details.trim()})`;
    }

    if (institutionLine.trim()) {
      layout.drawWrappedText(institutionLine, {
        sizePt: 8.8,
        color: PDF_COLORS.inkSecondary,
        lineHeightMm: 4.0,
      });
    }

    if (index < education.length - 1) {
      layout.advance(2.0);
    }
  });

  layout.advance(3.8);
}

function renderAdditionalInfo(layout: PdfLayoutEngine, resume: ResumeData) {
  const info = Array.isArray(resume.additional_info)
    ? resume.additional_info.filter((item) => Boolean(item?.trim()))
    : [];
  if (info.length === 0) return;

  layout.drawSectionHeading("Additional Information", 12);
  layout.drawBulletList(info, {
    sizePt: 8.9,
    lineHeightMm: 4.0,
    itemGapMm: 0.7,
  });
  layout.advance(3.4);
}

function renderReferences(layout: PdfLayoutEngine, resume: ResumeData) {
  if (!resume.references_text?.trim()) return;

  layout.drawSectionHeading("References", 8);
  layout.drawWrappedText(resume.references_text, {
    sizePt: 8.9,
    color: PDF_COLORS.inkSecondary,
    lineHeightMm: 4.0,
  });
}

/**
 * Generates a lightweight, ATS-friendly native vector PDF directly from ResumeData.
 */
export function buildResumePdf(resume: ResumeData): jsPDF {
  const layout = new PdfLayoutEngine();

  layout.doc.setProperties({
    title: `${sanitizePdfText(resume.name || "Resume").trim()} - Resume`,
    subject: sanitizePdfText(resume.title || "").trim(),
    author: sanitizePdfText(resume.name || "").trim(),
    creator: "Portfolio Resume Builder",
  });

  renderHeader(layout, resume);
  renderSummary(layout, resume.summary);
  renderSkills(layout, resume);
  renderExperience(layout, resume);
  renderProjects(layout, resume);
  renderEducation(layout, resume);
  renderAdditionalInfo(layout, resume);
  renderReferences(layout, resume);

  return layout.doc;
}

export async function downloadResumePdf(
  resume: ResumeData,
  fileName = "Rabin_Glan.pdf"
): Promise<void> {
  const pdf = buildResumePdf(resume);
  pdf.save(fileName);
}
