import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const unsupportedColor = /(?:oklch|oklab|lch|lab)\([^)]*\)/g;

export const downloadResumePdf = async (
  elementId = "resume-document",
  fileName = "Rabin_Glan.pdf"
) => {
  const element = document.getElementById(elementId);
  if (!element) throw new Error(`Element with id "${elementId}" not found`);

  await document.fonts.ready;

  const sourceNodes = [element, ...Array.from(element.querySelectorAll("*"))];

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: "#ffffff",
    onclone: (clonedDocument) => {
      const clonedElement = clonedDocument.getElementById(elementId);
      const clonedNodes = clonedElement
        ? [clonedElement, ...Array.from(clonedElement.querySelectorAll("*"))]
        : [];

      sourceNodes.forEach((sourceNode, index) => {
        const clonedNode = clonedNodes[index];
        if (!clonedNode || !("style" in clonedNode)) return;

        const computed = window.getComputedStyle(sourceNode);
        for (const property of Array.from(computed)) {
          (clonedNode as HTMLElement).style.setProperty(
            property,
            computed.getPropertyValue(property).replace(unsupportedColor, "#111827"),
            computed.getPropertyPriority(property)
          );
        }
      });

      clonedElement?.querySelectorAll<HTMLElement>("li").forEach((item) => {
        const text = clonedDocument.createElement("span");
        while (item.firstChild) text.appendChild(item.firstChild);
        text.style.display = "block";
        text.style.flex = "1";
        text.style.minWidth = "0";
        const marker = clonedDocument.createElement("span");
        marker.textContent = "•";
        marker.style.display = "block";
        marker.style.flex = "0 0 12px";
        marker.style.lineHeight = item.style.lineHeight;
        item.style.listStyle = "none";
        item.style.display = "flex";
        item.style.alignItems = "baseline";
        item.style.marginLeft = "-12px";
        item.append(marker, text);
      });


      clonedDocument
        .querySelectorAll("style, link[rel=\"stylesheet\"]")
        .forEach((node) => node.remove());
      clonedDocument.documentElement.classList.remove("dark");
      clonedDocument.body.style.backgroundColor = "#ffffff";
    },
  });

  const pdf = new jsPDF("p", "mm", "a4");
  const pageMargin = 8;
  const pageWidth = pdf.internal.pageSize.getWidth() - pageMargin * 2;
  const pageHeight = pdf.internal.pageSize.getHeight();
  const contentPageHeight = pageHeight - pageMargin * 2;
  const sourceRect = element.getBoundingClientRect();
  const cssToPdf = pageWidth / sourceRect.width;
  const lastTextBottom = Math.max(
    ...Array.from(element.querySelectorAll<HTMLElement>("h1, h2, h3, p, li"))
      .map((node) => node.getBoundingClientRect().bottom - sourceRect.top)
  );
  const imageHeight = Math.min(
    (canvas.height * pageWidth) / canvas.width,
    (lastTextBottom + 12) * cssToPdf
  );
  const links = Array.from(element.querySelectorAll<HTMLAnchorElement>("a[href]")).map(
    (anchor) => {
      const rect = anchor.getBoundingClientRect();
      return {
        href: anchor.href,
        left: rect.left - sourceRect.left,
        top: rect.top - sourceRect.top,
        width: rect.width,
        height: rect.height,
      };
    }
  );
  const breakCandidates = Array.from(
    element.querySelectorAll<HTMLElement>(
      "li, p, h2, h3, .experience-item, .project-item"
    )
  )
    .map((node) => (node.getBoundingClientRect().bottom - sourceRect.top) * cssToPdf)
    .filter((bottom) => bottom > 0 && bottom < imageHeight)
    .sort((a, b) => a - b);

  let offset = 0;

  while (imageHeight - offset > 0.5) {
    if (offset > 0) pdf.addPage();
    const pageStart = offset;
    const pageTarget = offset + contentPageHeight;
    const previousBreak = breakCandidates
      .filter((candidate) => candidate > offset + 2 && candidate <= pageTarget)
      .pop();
    const nextBreak = breakCandidates.find((candidate) => candidate > pageTarget);
    const safeBreak = previousBreak ?? nextBreak;
    // Leave a small buffer after the selected block so glyph descenders and
    // anti-aliased pixels cannot be clipped at the crop boundary.
    // When all remaining content fits, include it all. Selecting an earlier
    // text boundary here used to strand the final paragraph on another page.
    let pageEnd = imageHeight;
    if (imageHeight > pageTarget) {
      pageEnd = Math.min((safeBreak ?? pageTarget) + 2, pageTarget);
    }
    if (pageEnd <= offset) break;

    const sourceY = Math.round((pageStart / pageWidth) * canvas.width);
    const sourceHeight = Math.max(
      1,
      Math.round(((pageEnd - pageStart) / pageWidth) * canvas.width)
    );
    const pageCanvas = document.createElement("canvas");
    pageCanvas.width = canvas.width;
    pageCanvas.height = sourceHeight;
    const pageContext = pageCanvas.getContext("2d");
    if (!pageContext) throw new Error("Could not create PDF page canvas");
    pageContext.fillStyle = "#ffffff";
    pageContext.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
    pageContext.drawImage(
      canvas,
      0,
      sourceY,
      canvas.width,
      sourceHeight,
      0,
      0,
      pageCanvas.width,
      pageCanvas.height
    );
    const pageImageHeight = (sourceHeight * pageWidth) / canvas.width;
    pdf.addImage(pageCanvas, "PNG", pageMargin, pageMargin, pageWidth, pageImageHeight);

    links.forEach((link) => {
      const left = pageMargin + link.left * cssToPdf;
      const top = link.top * cssToPdf;
      const width = link.width * cssToPdf;
      const height = link.height * cssToPdf;
      const linkBottom = top + height;

      if (linkBottom <= pageStart || top >= pageEnd || width <= 0 || height <= 0) {
        return;
      }

      const visibleTop = Math.max(top, pageStart) - pageStart;
      const visibleBottom = Math.min(linkBottom, pageEnd) - pageStart;
      pdf.link(left, pageMargin + visibleTop, width, visibleBottom - visibleTop, {
        url: link.href,
      });
    });

    offset = pageEnd;
  }

  pdf.save(fileName);
};
