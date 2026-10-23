import { getSessionUser } from "@/lib/auth/session";
import { buildTemplate } from "@/lib/diplomas/excel";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Sign in to download the template." }, { status: 401 });

  const bytes = await buildTemplate();
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="diplomas-template.xlsx"',
      "Cache-Control": "no-store",
    },
  });
}
