import { NextResponse } from "next/server";
import { submissionSchema } from "@/lib/schema";

export const runtime = "nodejs";

// Stores submissions in Supabase through its REST API, server-side only.
// If SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are missing we answer 503 and store NOTHING.
export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "invalid_json" }, { status: 400 }); }

  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 422 });
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true }); // bot: pretend success, store nothing

  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const row = {
    kind: d.kind, role: d.kind === "join" ? d.role : null, locale: d.locale, name: d.name,
    country: d.kind === "join" ? d.country : null, location: d.kind === "join" ? d.location : null,
    phone: d.kind === "join" ? d.phone : null, email: d.email || null, details: d.details, consent: d.consent,
  };
  try {
    const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/submissions`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(row),
    });
    if (!r.ok) { console.error("Supabase insert failed", r.status); return NextResponse.json({ error: "storage" }, { status: 502 }); }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Supabase unreachable", e);
    return NextResponse.json({ error: "storage" }, { status: 502 });
  }
}
