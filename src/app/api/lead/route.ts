// Public lead endpoint for the static HRMS pages (the welcome popup posts here).
// It reuses the same submitLead action as the React forms, so validation, rate limits and storage are shared.
import { NextResponse } from "next/server";
import { submitLead } from "@/app/actions/lead";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const formData = new FormData();
  for (const [key, value] of Object.entries(body as Record<string, unknown>)) {
    formData.set(key, value == null ? "" : String(value));
  }
  const result = await submitLead(formData);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
