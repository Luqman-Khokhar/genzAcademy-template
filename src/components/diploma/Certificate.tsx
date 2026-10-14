import { CERT, certificateView, verificationQr } from "@/lib/diplomas/certificate";
import { cn } from "@/lib/cn";
import type { CertificateData } from "@/types";

interface CertificateProps {
  data: CertificateData;
  /** Distinguishes the arc path id when several certificates share a page. */
  idSuffix?: string;
  className?: string;
}

/**
 * The diploma artwork: the real template image with the student's details
 * laid over it. Scales fluidly with its container (780 × 540 aspect).
 */
export function Certificate({ data, idSuffix = "main", className }: CertificateProps) {
  const v = certificateView(data);
  const qr = verificationQr(data.regNo);
  const arcId = `cert-arc-${idSuffix}`;

  return (
    <svg
      role="img"
      aria-label={v.ariaLabel}
      viewBox={`0 0 ${CERT.width} ${CERT.height}`}
      className={cn("block h-auto w-full bg-white", className)}
    >
      <image href="/diploma/template.jpg" x="0" y="0" width={CERT.width} height={CERT.height} preserveAspectRatio="none" />
      <defs>
        <path id={arcId} d={CERT.arc.d} fill="none" />
      </defs>

      <text
        x={CERT.regNo.x}
        y={CERT.regNo.y}
        fontFamily="var(--font-cert-sans)"
        fontWeight="700"
        fontSize={CERT.regNo.size}
        textDecoration="underline"
      >
        {v.regNo}
      </text>

      <g textAnchor="middle" fontFamily="var(--font-cert-serif)" fontWeight="700">
        <text x={CERT.name.x} y={CERT.name.y} fontSize={CERT.name.size} fill={CERT.name.color}>
          {v.name}
        </text>
        <text x={CERT.father.x} y={CERT.father.y} fontSize={CERT.father.size} fill={CERT.father.color}>
          {v.father}
        </text>
        <text x={CERT.line1.x} y={CERT.line1.y} fontSize={CERT.line1.size}>
          {v.line1}
        </text>
        <text x={CERT.line2.x} y={CERT.line2.y} fontSize={CERT.line2.size}>
          {v.line2}
        </text>
      </g>

      <g fontFamily="var(--font-cert-arc)" fontWeight="700">
        <text transform="translate(1.3 1.3)" fill={CERT.arc.shadow} fillOpacity=".55">
          <textPath href={`#${arcId}`}>
            <tspan fontSize={CERT.arc.durationSize}>{v.duration} </tspan>
            <tspan fontSize={CERT.arc.awardSize}>{v.award}</tspan>
          </textPath>
        </text>
        <text fill={CERT.arc.color}>
          <textPath href={`#${arcId}`}>
            <tspan fontSize={CERT.arc.durationSize}>{v.duration} </tspan>
            <tspan fontSize={CERT.arc.awardSize}>{v.award}</tspan>
          </textPath>
        </text>
      </g>

      <g fontFamily="var(--font-cert-sans)" fontSize={CERT.results.size} fill={CERT.results.color}>
        <text x={CERT.results.x} y={CERT.results.y[0]}>{v.grade}</text>
        <text x={CERT.results.x} y={CERT.results.y[1]}>{v.obtained}</text>
        <text x={CERT.results.x} y={CERT.results.y[2]}>{v.total}</text>
      </g>

      <text
        x={CERT.issued.x}
        y={CERT.issued.y}
        textAnchor="middle"
        fontFamily="var(--font-cert-sans)"
        fontWeight="700"
        fontSize={CERT.issued.size}
      >
        {v.issued}
      </text>

      <svg
        x={CERT.qr.x}
        y={CERT.qr.y}
        width={CERT.qr.size}
        height={CERT.qr.size}
        viewBox={`0 0 ${qr.size} ${qr.size}`}
        shapeRendering="crispEdges"
      >
        <rect width={qr.size} height={qr.size} fill="#FFFFFF" />
        <path d={qr.path} fill="#000000" />
      </svg>
    </svg>
  );
}
