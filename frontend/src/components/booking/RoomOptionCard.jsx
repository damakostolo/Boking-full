import { formatPrice } from "../../utils/formatters";
import { Button } from "../ui/Button";

export function RoomOptionCard({ room, currency = "USD", selected = false, onSelect }) {
  return (
    <article
      className={`rounded-xl border p-4 transition ${
        selected ? "border-brand-500 bg-brand-50" : "border-ink-200 bg-white"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="text-base font-semibold text-ink-900">{room.name}</h4>
          <p className="mt-1 text-sm text-ink-600">{room.beds}</p>
          <p className="mt-2 text-xs text-ink-500">
            {room.freeCancellation ? "Free cancellation" : "Non-refundable rate"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-ink-500">per night</p>
          <p className="text-lg font-bold text-ink-900">{formatPrice(room.price, currency)}</p>
          <Button onClick={() => onSelect(room)} className="mt-3 px-4 py-2">
            {selected ? "Selected" : "Select"}
          </Button>
        </div>
      </div>
    </article>
  );
}