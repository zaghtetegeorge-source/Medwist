import { NextResponse } from "next/server";
import { createBooking } from "@/lib/db";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.phone !== "string" ||
    typeof body.service !== "string" ||
    typeof body.date !== "string" ||
    typeof body.time !== "string"
  ) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const booking = createBooking({
    name: body.name,
    phone: body.phone,
    email: typeof body.email === "string" ? body.email : "",
    service: body.service,
    date: body.date,
    time: body.time,
    notes: typeof body.notes === "string" ? body.notes : null,
    locale: typeof body.locale === "string" ? body.locale : null,
  });

  return NextResponse.json({ booking }, { status: 201 });
}
