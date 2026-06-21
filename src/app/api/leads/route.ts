import { NextResponse } from "next/server";
import { createLead } from "@/lib/db";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body.name !== "string" || typeof body.phone !== "string") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const lead = createLead({
    name: body.name,
    phone: body.phone,
    email: typeof body.email === "string" ? body.email : "",
    country: typeof body.country === "string" ? body.country : null,
    service: typeof body.service === "string" ? body.service : null,
    message: typeof body.message === "string" ? body.message : null,
    source: typeof body.source === "string" ? body.source : null,
    locale: typeof body.locale === "string" ? body.locale : null,
  });

  return NextResponse.json({ lead }, { status: 201 });
}
