import { formatDate, formatNights, formatPrice } from "../../utils/formatters";

export function BookingSummary({ hotel, room, checkIn, checkOut, guests, currency = "USD" }) {
  if (!hotel || !room) {
    return (
      <aside className="card-surface p-5">
        <h3 className="text-base font-semibold text-ink-900">Booking summary</h3>
        <p className="mt-2 text-sm text-ink-600">Select a room and dates to view totals.</p>
      </aside>
    );
  }

  const nights = checkIn && checkOut ? formatNights(checkIn, checkOut) : 1;
  const total = room.price * nights;

  return (
    <aside className="card-surface p-5">
      <h3 className="text-base font-semibold text-ink-900">Booking summary</h3>
      <div className="mt-3 space-y-2 text-sm text-ink-700">
        <p>
          <span className="font-medium">Hotel:</span> {hotel.name}
        </p>
        <p>
          <span className="font-medium">Room:</span> {room.name}
        </p>
        <p>
          <span className="font-medium">Dates:</span> {formatDate(checkIn)} - {formatDate(checkOut)}
        </p>
        <p>
          <span className="font-medium">Guests:</span> {guests}
        </p>
      </div>
      <div className="mt-4 border-t border-ink-100 pt-4">
        <p className="text-sm text-ink-500">{nights} night(s)</p>
        <p className="text-xl font-bold text-ink-900">{formatPrice(total, currency)}</p>
      </div>
    </aside>
  );
}