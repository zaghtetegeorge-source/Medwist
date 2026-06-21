import { listBookings } from "@/lib/db";
import { BookingsTable } from "@/components/admin/BookingsTable";

export default function AdminBookingsPage() {
  const bookings = listBookings();

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-950">Bookings</h1>
      <p className="mt-1 text-sm text-slate-500">{bookings.length} total</p>
      <div className="mt-6">
        <BookingsTable bookings={bookings} />
      </div>
    </div>
  );
}
