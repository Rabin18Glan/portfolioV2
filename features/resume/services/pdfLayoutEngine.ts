import jsPDF from "jspdf";

export type RgbColor = readonly [number, number, number];

export interface InlineRun {
  text: string;
  bold?: boolean;
  color?: RgbColor;
  url?: string;
}

export const PDF_COLORS = {
  inkPrimary: [17, 24, 39] as RgbColor,
  inkBody: [31, 41, 55] as RgbColor,
  inkSecondary: [55, 65, 81] as RgbColor,
  inkMuted: [75, 85, 99] as RgbColor,
  inkSubtle: [107, 114, 128] as RgbColor,
  inkSeparator: [156, 163, 175] as RgbColor,
  link: [27, 41, 58] as RgbColor,
  rule: [31, 41, 55] as RgbColor,
};

const PAGE_MARGIN_X = 14;
const PAGE_MARGIN_TOP = 14;
const PAGE_MARGIN_BOTTOM = 14;
const BULLET_INDENT = 3.6;

/**
 * Normalizes characters that fall outside standard PDF WinAnsi encoding
 * while preserving native WinAnsi punctuation (en/em dashes, bullets, quotes).
 */
export function sanitizePdfText(value: string): string {
  return value
    .replace(/\u00A0/g, " ")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/→/g, "->")
    .replace(/←/g, "<-")
    .replace(/≥/g, ">=")
    .replace(/≤/g, "<=");
}

export class PdfLayoutEngine {
  readonly doc: jsPDF;
  readonly marginX = PAGE_MARGIN_X;
  readonly marginTop = PAGE_MARGIN_TOP;
  readonly marginBottom = PAGE_MARGIN_BOTTOM;
  readonly pageWidth: number;
  readonly pageHeight: number;
  readonly contentWidth: number;
  readonly usableHeight: number;
  readonly maxY: number;

  cursorY: number;

  constructor() {
    this.doc = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: "a4",
      compress: true,
    });
    this.pageWidth = this.doc.internal.pageSize.getWidth();
    this.pageHeight = this.doc.internal.pageSize.getHeight();
    this.contentWidth = this.pageWidth - this.marginX * 2;
    this.usableHeight = this.pageHeight - this.marginTop - this.marginBottom;
    this.maxY = this.pageHeight - this.marginBottom;
    this.cursorY = this.marginTop;
  }

  setStyle(
    sizePt: number,
    style: "normal" | "bold" = "normal",
    color: RgbColor = PDF_COLORS.inkBody
  ) {
    this.doc.setFont("helvetica", style);
    this.doc.setFontSize(sizePt);
    this.doc.setTextColor(color[0], color[1], color[2]);
  }

  ensureSpace(requiredMm: number) {
    if (this.cursorY + requiredMm > this.maxY) {
      this.doc.addPage();
      this.cursorY = this.marginTop;
    }
  }

  /**
   * Moves to a new page if the full block won't fit on the current page
   * (while allowing oversized blocks taller than half a page to flow naturally).
   */
  keepBlockTogether(estimatedHeightMm: number) {
    if (
      estimatedHeightMm > 0 &&
      estimatedHeightMm <= this.usableHeight * 0.55 &&
      this.cursorY > this.marginTop &&
      this.cursorY + estimatedHeightMm > this.maxY
    ) {
      this.doc.addPage();
      this.cursorY = this.marginTop;
    }
  }

  measureBulletListHeight(
    bullets: string[],
    options: { sizePt?: number; lineHeightMm?: number; itemGapMm?: number } = {}
  ): number {
    const { sizePt = 9.0, lineHeightMm = 4.0, itemGapMm = 0.8 } = options;
    const textMaxWidth = this.contentWidth - BULLET_INDENT;
    this.setStyle(sizePt, "normal", PDF_COLORS.inkBody);

    let total = 0;
    for (const rawBullet of bullets) {
      const clean = sanitizePdfText(rawBullet).trim();
      if (!clean) continue;
      const lines = this.doc.splitTextToSize(clean, textMaxWidth) as string[];
      total += lines.length * lineHeightMm + itemGapMm;
    }
    return total;
  }

  advance(mm: number) {
    this.cursorY += mm;
  }

  drawRule(thicknessMm = 0.25, color: RgbColor = PDF_COLORS.rule) {
    this.doc.setDrawColor(color[0], color[1], color[2]);
    this.doc.setLineWidth(thicknessMm);
    this.doc.line(
      this.marginX,
      this.cursorY,
      this.marginX + this.contentWidth,
      this.cursorY
    );
  }

  drawSectionHeading(title: string, minFollowingContentMm = 14) {
    const headingBlockHeight = 7.5;
    this.ensureSpace(headingBlockHeight + minFollowingContentMm);

    this.setStyle(9.5, "bold", PDF_COLORS.inkPrimary);
    this.doc.text(
      sanitizePdfText(title).trim().toUpperCase(),
      this.marginX,
      this.cursorY
    );
    this.cursorY += 1.6;
    this.drawRule(0.28, PDF_COLORS.rule);
    this.cursorY += 4.2;
  }

  drawWrappedText(
    text: string,
    options: {
      sizePt?: number;
      style?: "normal" | "bold";
      color?: RgbColor;
      lineHeightMm?: number;
      indentMm?: number;
      maxWidthMm?: number;
    } = {}
  ) {
    const clean = sanitizePdfText(text).trim();
    if (!clean) return;

    const {
      sizePt = 9.2,
      style = "normal",
      color = PDF_COLORS.inkBody,
      lineHeightMm = 4.2,
      indentMm = 0,
      maxWidthMm = this.contentWidth - indentMm,
    } = options;

    this.setStyle(sizePt, style, color);
    const lines = this.doc.splitTextToSize(clean, maxWidthMm) as string[];

    for (const line of lines) {
      this.ensureSpace(lineHeightMm);
      this.doc.text(line, this.marginX + indentMm, this.cursorY);
      this.cursorY += lineHeightMm;
    }
  }

  /**
   * Renders a paragraph with a bold label prefix (e.g. "Technologies: ")
   * followed inline by wrapped regular text.
   */
  drawLabeledParagraph(
    label: string,
    body: string,
    options: {
      sizePt?: number;
      lineHeightMm?: number;
      labelColor?: RgbColor;
      bodyColor?: RgbColor;
    } = {}
  ) {
    const cleanLabel = sanitizePdfText(label).trim();
    const cleanBody = sanitizePdfText(body).trim();
    if (!cleanLabel && !cleanBody) return;

    const {
      sizePt = 9.1,
      lineHeightMm = 4.1,
      labelColor = PDF_COLORS.inkPrimary,
      bodyColor = PDF_COLORS.inkBody,
    } = options;

    const prefix = cleanLabel ? `${cleanLabel}: ` : "";
    this.setStyle(sizePt, "bold", labelColor);
    const prefixWidth = prefix ? this.doc.getTextWidth(prefix) : 0;

    if (!cleanBody) {
      this.ensureSpace(lineHeightMm);
      this.doc.text(prefix.trimEnd(), this.marginX, this.cursorY);
      this.cursorY += lineHeightMm;
      return;
    }

    this.setStyle(sizePt, "normal", bodyColor);
    const firstLineMaxWidth = Math.max(20, this.contentWidth - prefixWidth);
    const words = cleanBody.split(/\s+/);
    const firstLineWords: string[] = [];

    for (const word of words) {
      const candidate = [...firstLineWords, word].join(" ");
      if (this.doc.getTextWidth(candidate) <= firstLineMaxWidth) {
        firstLineWords.push(word);
      } else {
        break;
      }
    }

    const firstLineText = firstLineWords.join(" ");
    const remainingText = words.slice(firstLineWords.length).join(" ");
    const wrappedTail = remainingText
      ? (this.doc.splitTextToSize(remainingText, this.contentWidth) as string[])
      : [];

    this.ensureSpace(lineHeightMm);
    if (prefix) {
      this.setStyle(sizePt, "bold", labelColor);
      this.doc.text(prefix, this.marginX, this.cursorY);
    }
    if (firstLineText) {
      this.setStyle(sizePt, "normal", bodyColor);
      this.doc.text(firstLineText, this.marginX + prefixWidth, this.cursorY);
    }
    this.cursorY += lineHeightMm;

    if (wrappedTail.length > 0) {
      this.setStyle(sizePt, "normal", bodyColor);
      for (const line of wrappedTail) {
        this.ensureSpace(lineHeightMm);
        this.doc.text(line, this.marginX, this.cursorY);
        this.cursorY += lineHeightMm;
      }
    }
  }

  /**
   * Renders a two-column header row (e.g. Company / Period or Title / Link)
   * with automatic wrapping on the left if the title is long.
   */
  drawSplitRow(options: {
    leftText: string;
    leftSizePt?: number;
    leftStyle?: "normal" | "bold";
    leftColor?: RgbColor;
    leftSuffix?: string;
    leftSuffixColor?: RgbColor;
    rightText?: string;
    rightSizePt?: number;
    rightStyle?: "normal" | "bold";
    rightColor?: RgbColor;
    rightUrl?: string;
    lineHeightMm?: number;
  }) {
    const {
      leftText,
      leftSizePt = 9.8,
      leftStyle = "bold",
      leftColor = PDF_COLORS.inkPrimary,
      leftSuffix,
      leftSuffixColor = PDF_COLORS.inkMuted,
      rightText,
      rightSizePt = 8.4,
      rightStyle = "normal",
      rightColor = PDF_COLORS.inkMuted,
      rightUrl,
      lineHeightMm = 4.3,
    } = options;

    const cleanLeft = sanitizePdfText(leftText).trim();
    const cleanSuffix = leftSuffix ? sanitizePdfText(leftSuffix).trim() : "";
    const cleanRight = rightText ? sanitizePdfText(rightText).trim() : "";

    let rightWidth = 0;
    if (cleanRight) {
      this.setStyle(rightSizePt, rightStyle, rightColor);
      rightWidth = this.doc.getTextWidth(cleanRight);
    }

    const leftMaxWidth = cleanRight
      ? Math.max(40, this.contentWidth - rightWidth - 4)
      : this.contentWidth;

    this.setStyle(leftSizePt, leftStyle, leftColor);
    const leftLines = this.doc.splitTextToSize(cleanLeft, leftMaxWidth) as string[];
    const firstLine = leftLines[0] ?? "";
    const firstLineWidth = this.doc.getTextWidth(firstLine);

    this.ensureSpace(lineHeightMm);
    const firstRowY = this.cursorY;

    this.doc.text(firstLine, this.marginX, firstRowY);

    let suffixMovedToNextLine = false;
    if (cleanSuffix && leftLines.length === 1) {
      const suffixText = ` — ${cleanSuffix}`;
      this.setStyle(8.4, "normal", leftSuffixColor);
      const suffixWidth = this.doc.getTextWidth(suffixText);
      if (firstLineWidth + suffixWidth <= leftMaxWidth) {
        this.doc.text(suffixText, this.marginX + firstLineWidth, firstRowY);
      } else {
        suffixMovedToNextLine = true;
      }
    }

    if (cleanRight) {
      this.setStyle(rightSizePt, rightStyle, rightColor);
      const rightX = this.marginX + this.contentWidth - rightWidth;
      if (rightUrl) {
        this.doc.textWithLink(cleanRight, rightX, firstRowY, { url: rightUrl });
        this.doc.setDrawColor(rightColor[0], rightColor[1], rightColor[2]);
        this.doc.setLineWidth(0.16);
        this.doc.line(rightX, firstRowY + 0.7, rightX + rightWidth, firstRowY + 0.7);
      } else {
        this.doc.text(cleanRight, rightX, firstRowY);
      }
    }

    this.cursorY += lineHeightMm;

    if (suffixMovedToNextLine && cleanSuffix) {
      this.drawWrappedText(cleanSuffix, {
        sizePt: 8.4,
        color: leftSuffixColor,
        lineHeightMm: 3.8,
        maxWidthMm: leftMaxWidth,
      });
    }

    if (leftLines.length > 1) {
      this.setStyle(leftSizePt, leftStyle, leftColor);
      for (const extraLine of leftLines.slice(1)) {
        this.ensureSpace(lineHeightMm);
        this.doc.text(extraLine, this.marginX, this.cursorY);
        this.cursorY += lineHeightMm;
      }
    }
  }

  /**
   * Renders a list of inline segments (separated by " | ") that wrap cleanly
   * across lines while preserving clickable links.
   */
  drawContactRuns(
    groups: InlineRun[][],
    options: { sizePt?: number; lineHeightMm?: number } = {}
  ) {
    if (groups.length === 0) return;

    const { sizePt = 8.4, lineHeightMm = 4.0 } = options;
    const separator = "  |  ";
    this.setStyle(sizePt, "normal", PDF_COLORS.inkSeparator);
    const sepWidth = this.doc.getTextWidth(separator);

    const measureGroup = (runs: InlineRun[]): number => {
      let total = 0;
      for (const run of runs) {
        this.setStyle(sizePt, run.bold ? "bold" : "normal", run.color ?? PDF_COLORS.inkBody);
        total += this.doc.getTextWidth(sanitizePdfText(run.text));
      }
      return total;
    };

    let currentX = this.marginX;
    let isLineStart = true;

    this.ensureSpace(lineHeightMm);

    for (const group of groups) {
      const groupWidth = measureGroup(group);
      const neededWidth = isLineStart ? groupWidth : sepWidth + groupWidth;

      if (!isLineStart && currentX + neededWidth > this.marginX + this.contentWidth) {
        this.cursorY += lineHeightMm;
        this.ensureSpace(lineHeightMm);
        currentX = this.marginX;
        isLineStart = true;
      }

      if (!isLineStart) {
        this.setStyle(sizePt, "normal", PDF_COLORS.inkSeparator);
        this.doc.text(separator, currentX, this.cursorY);
        currentX += sepWidth;
      }

      for (const run of group) {
        const text = sanitizePdfText(run.text);
        if (!text) continue;
        const color = run.color ?? PDF_COLORS.inkBody;
        this.setStyle(sizePt, run.bold ? "bold" : "normal", color);
        const width = this.doc.getTextWidth(text);

        if (run.url) {
          this.doc.textWithLink(text, currentX, this.cursorY, { url: run.url });
        } else {
          this.doc.text(text, currentX, this.cursorY);
        }
        currentX += width;
      }

      isLineStart = false;
    }

    this.cursorY += lineHeightMm;
  }

  drawBulletList(
    bullets: string[],
    options: { sizePt?: number; lineHeightMm?: number; itemGapMm?: number } = {}
  ) {
    const { sizePt = 9.0, lineHeightMm = 4.0, itemGapMm = 0.8 } = options;
    const textMaxWidth = this.contentWidth - BULLET_INDENT;

    for (const rawBullet of bullets) {
      const clean = sanitizePdfText(rawBullet).trim();
      if (!clean) continue;

      this.setStyle(sizePt, "normal", PDF_COLORS.inkBody);
      const lines = this.doc.splitTextToSize(clean, textMaxWidth) as string[];

      for (let i = 0; i < lines.length; i += 1) {
        this.ensureSpace(lineHeightMm);
        if (i === 0) {
          this.doc.text("•", this.marginX + 0.8, this.cursorY);
        }
        this.doc.text(lines[i], this.marginX + BULLET_INDENT, this.cursorY);
        this.cursorY += lineHeightMm;
      }

      this.cursorY += itemGapMm;
    }
  }
}
