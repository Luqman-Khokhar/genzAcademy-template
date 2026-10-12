import type { NextRequest } from "next/server";
import { findDiplomaByRegNo } from "@/lib/data/diplomas";

/** Public verification lookup by registration number. */
export async function GET(_req: NextRequest, ctx: RouteContext<"/api/diplomas/[regNo]">) {
  const { regNo } = await ctx.params;
  try {
    const diploma = await findDiplomaByRegNo(decodeURIComponent(regNo));
    if (!diploma) {
      return Response.json({ error: "No diploma found for this ID." }, { status: 404 });
    }
    return Response.json({ diploma }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[api] diploma lookup failed", err);
    return Response.json({ error: "We couldn't check records right now. Please try again." }, { status: 500 });
  }
}
