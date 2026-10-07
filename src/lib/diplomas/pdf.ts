import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, StandardFonts, degrees, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { CERT, arcCentre, certificateView, verificationQr } from "@/lib/diplomas/certificate";
import type { CertificateData } from "@/types";

const hex = (value: string) => {
  const n = parseInt(value.slice(1), 16);
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};

let templateBytes: Promise<Buffer> | null = null;
const template = () =>
  (templateBytes ??= readFile(path.join(process.cwd(), "public", "diploma", "template.jpg")));

/** PDF y-axis grows upwards; the layout is measured from the top. */
const flipY = (y: number) => CERT.height - y;

function centred(page: PDFPage, text: string, x: number, y: number, size: number, font: PDFFont, color = rgb(0, 0, 0)) {
  if (!text) return;
  page.drawText(text, { x: x - font.widthOfTextAtSize(text, size) / 2, y: flipY(y), size, font, color });
}

/** Lays glyphs along the template's arc, the way SVG <textPath> does. */
function drawOnArc(
  page: PDFPage,
  parts: { text: string; size: number }[],
  font: PDFFont,
  color: ReturnType<typeof rgb>,
  offset = 0,
  opacity = 1,
) {
  const c = arcCentre();
  const { start, r } = CERT.arc;
  let angle = Math.atan2(start.y - c.y, start.x - c.x);
  for (const part of parts) {
    for (const ch of part.text) {
      const w = font.widthOfTextAtSize(ch, part.size);
      const x = c.x + r * Math.cos(angle);
      const y = c.y + r * Math.sin(angle);
      // Tangent when the angle decreases (sweep-flag 0), in screen coordinates.
      const rot = Math.atan2(-Math.cos(angle), Math.sin(angle));
      page.drawText(ch, {
        x: x + offset,
        y: flipY(y + offset),
        size: part.size,
        font,
        color,
        opacity,
        rotate: degrees((-rot * 180) / Math.PI),
      });
      angle -= w / r;
    }
  }
}

export async function renderDiplomaPdf(data: CertificateData): Promise<Uint8Array> {
  const v = certificateView(data);
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Diploma – ${data.studentName} (${data.regNo})`);
  pdf.setAuthor("GenZ Academy");
  pdf.setSubject(data.course);

  const page = pdf.addPage([CERT.width, CERT.height]);
  const bg = await pdf.embedJpg(await template());
  page.drawImage(bg, { x: 0, y: 0, width: CERT.width, height: CERT.height });

  const serifBold = await pdf.embedFont(StandardFonts.TimesRomanBold);
  const sansBold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const sans = await pdf.embedFont(StandardFonts.Helvetica);

  // Reg. No. (underlined)
  page.drawText(v.regNo, { x: CERT.regNo.x, y: flipY(CERT.regNo.y), size: CERT.regNo.size, font: sansBold });
  const regW = sansBold.widthOfTextAtSize(v.regNo, CERT.regNo.size);
  page.drawLine({
    start: { x: CERT.regNo.x, y: flipY(CERT.regNo.y) - 2 },
    end: { x: CERT.regNo.x + regW, y: flipY(CERT.regNo.y) - 2 },
    thickness: 0.9,
  });

  centred(page, v.name, CERT.name.x, CERT.name.y, CERT.name.size, serifBold, hex(CERT.name.color));
  centred(page, v.father, CERT.father.x, CERT.father.y, CERT.father.size, serifBold, hex(CERT.father.color));
  centred(page, v.line1, CERT.line1.x, CERT.line1.y, CERT.line1.size, serifBold);
  centred(page, v.line2, CERT.line2.x, CERT.line2.y, CERT.line2.size, serifBold);

  const arcParts = [
    { text: `${v.duration} `, size: CERT.arc.durationSize },
    { text: v.award, size: CERT.arc.awardSize },
  ];
  drawOnArc(page, arcParts, serifBold, hex(CERT.arc.shadow), 1.3, 0.55);
  drawOnArc(page, arcParts, serifBold, hex(CERT.arc.color));

  [v.grade, v.obtained, v.total].forEach((value, i) =>
    page.drawText(value, {
      x: CERT.results.x,
      y: flipY(CERT.results.y[i]!),
      size: CERT.results.size,
      font: sans,
      color: hex(CERT.results.color),
    }),
  );

  centred(page, v.issued, CERT.issued.x, CERT.issued.y, CERT.issued.size, sansBold);

  // QR code on a white tile
  const qr = verificationQr(data.regNo);
  const cell = CERT.qr.size / qr.size;
  const top = flipY(CERT.qr.y);
  page.drawRectangle({ x: CERT.qr.x, y: top - CERT.qr.size, width: CERT.qr.size, height: CERT.qr.size, color: rgb(1, 1, 1) });
  for (let r = 0; r < qr.size; r++) {
    for (let c = 0; c < qr.size; c++) {
      if (!qr.isDark(r, c)) continue;
      page.drawRectangle({
        x: CERT.qr.x + c * cell,
        y: top - (r + 1) * cell,
        width: cell + 0.05,
        height: cell + 0.05,
        color: rgb(0, 0, 0),
      });
    }
  }

  return pdf.save();
}
