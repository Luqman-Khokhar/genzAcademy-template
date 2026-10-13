import type { NextRequest } from "next/server";
import { findDiplomaRecord } from "@/lib/data/diplomas";
import { toDiplomaDTO } from "@/lib/data/mappers";
import { diplomaToCertificate } from "@/lib/diplomas/certificate";
import { renderDiplomaPdf } from "@/lib/diplomas/pdf";
import { readStoredFile } from "@/lib/diplomas/storage";

/** Uploaded PDF if there is one, otherwise a PDF generated from the record. */
export async function GET(req: NextRequest, ctx: RouteContext<"/api/diplomas/[regNo]/pdf">) {
  const { regNo } = await ctx.params;
  try {
    const record = await findDiplomaRecord(decodeURIComponent(regNo));
    if (!record) return Response.json({ error: "No diploma found for this ID." }, { status: 404 });

    const bytes = record.pdfFile
      ? new Uint8Array(await readStoredFile(record.pdfFile))
      : await renderDiplomaPdf(diplomaToCertificate(toDiplomaDTO(record)));

    const download = req.nextUrl.searchParams.get("download") === "1";
    const filename = `diploma-${record.regNo.replace(/[^A-Z0-9-]/gi, "_")}.pdf`;
    return new Response(bytes as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${filename}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    console.error("[api] diploma pdf failed", err);
    return Response.json({ error: "Couldn't prepare the PDF. Please try again." }, { status: 500 });
  }
}
