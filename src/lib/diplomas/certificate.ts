import QRCode from "qrcode";
import { diplomaVerifyUrl } from "@/lib/site";
import type { CertificateData, DiplomaDTO } from "@/types";

/**
 * Layout of the printed diploma, in the template's own units (780 × 540).
 * Shared by the on-screen SVG and the generated PDF so both match exactly.
 */
export const CERT = {
  width: 780,
  height: 540,
  regNo: { x: 91.1, y: 142.7, size: 14.04 },
  name: { x: 433.95, y: 265.06, size: 15.96, color: "#680000" },
  father: { x: 433.95, y: 322.66, size: 15.96, color: "#680000" },
  line1: { x: 435.3, y: 372.07, size: 15.96 },
  line2: { x: 435.3, y: 400.87, size: 15.96 },
  arc: {
    d: "M 152.23 389.66 A 294.45 294.45 0 0 0 236.15 157.08",
    start: { x: 152.23, y: 389.66 },
    end: { x: 236.15, y: 157.08 },
    r: 294.45,
    durationSize: 16.8,
    awardSize: 15.1,
    color: "#73091B",
    shadow: "#8C8C8C",
  },
  results: { x: 708.36, y: [360.29, 374.71, 389.11], size: 12, color: "#FF0000" },
  issued: { x: 168.07, y: 464.3, size: 14.04 },
  qr: { x: 624.5, y: 264.2, size: 76.4 },
} as const;

export interface CertificateView {
  regNo: string;
  name: string;
  father: string;
  line1: string;
  line2: string;
  duration: string;
  award: string;
  grade: string;
  obtained: string;
  total: string;
  issued: string;
  ariaLabel: string;
}

/** Splits the course name over two centred lines, as on the paper diploma. */
export function splitCourse(course: string): [string, string] {
  const words = course.replace(/\s*\(.*?\)\s*/g, " ").trim().split(/\s+/).filter(Boolean);
  const half = Math.ceil(words.length / 2);
  return [words.slice(0, half).join(" "), words.slice(half).join(" ")];
}

export function certificateView(data: CertificateData): CertificateView {
  const [line1, line2] = splitCourse(data.course);
  return {
    regNo: data.regNo,
    name: data.studentName.toUpperCase(),
    father: data.fatherName.toUpperCase(),
    line1,
    line2,
    duration: data.duration,
    award: data.award || "Diploma",
    grade: data.grade,
    obtained: data.obtainedMarks,
    total: data.totalMarks,
    issued: data.issued,
    ariaLabel: `Diploma of ${data.studentName}, ${data.course}, registration number ${data.regNo}`,
  };
}

export function diplomaToCertificate(d: DiplomaDTO): CertificateData {
  return {
    regNo: d.regNo,
    studentName: d.studentName,
    fatherName: d.fatherName,
    course: d.course,
    duration: d.duration,
    award: d.award,
    grade: d.grade || "—",
    obtainedMarks: d.obtainedMarks == null ? "—" : String(d.obtainedMarks),
    totalMarks: d.totalMarks == null ? "—" : String(d.totalMarks),
    issued: d.issued,
  };
}

export const SAMPLE_CERTIFICATE: CertificateData = {
  regNo: "1200-XXX",
  studentName: "Your name",
  fatherName: "Father's name",
  course: "Your Course",
  duration: "6 Months",
  grade: "—",
  obtainedMarks: "—",
  totalMarks: "500",
  issued: "DD-MM-YYYY",
};

export interface QrMatrix {
  size: number;
  isDark: (row: number, col: number) => boolean;
  path: string;
}

/** QR code for the verification link, as an SVG path of 1×1 modules. */
export function verificationQr(regNo: string): QrMatrix {
  const qr = QRCode.create(diplomaVerifyUrl(regNo), { errorCorrectionLevel: "M" });
  const { size, data } = qr.modules;
  const isDark = (r: number, c: number) => !!data[r * size + c];
  let path = "";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) if (isDark(r, c)) path += `M${c} ${r}h1v1h-1z`;
  }
  return { size, isDark, path };
}

/** Centre of the curved "duration + award" text path (SVG endpoint → centre conversion). */
export function arcCentre() {
  const { start, end, r } = CERT.arc;
  const mx = (start.x - end.x) / 2;
  const my = (start.y - end.y) / 2;
  const factor = Math.sqrt(Math.max(0, (r * r - (mx * mx + my * my)) / (mx * mx + my * my)));
  // large-arc flag equals sweep flag (both 0) → negative root; angle decreases along the path.
  const cxp = -factor * my;
  const cyp = factor * mx;
  return { x: cxp + (start.x + end.x) / 2, y: cyp + (start.y + end.y) / 2 };
}
