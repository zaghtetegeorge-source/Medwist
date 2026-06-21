import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  listBookings,
  updateBookingStatus,
  LEAD_STATUSES,
  type LeadStatus,
} from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ bookings: listBookings() });
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.id !== "string" ||
    !LEAD_STATUSES.includes(body.status)
  ) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const booking = updateBookingStatus(body.id, body.status as LeadStatus);
  return NextResponse.json({ booking });
}
