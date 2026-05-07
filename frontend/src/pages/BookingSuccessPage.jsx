import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Check, CircleCheckBig, Download, Route, X } from "lucide-react";
import { useAppData } from "../hooks/useAppData";
import { useAuth } from "../hooks/useAuth";

function formatArrivalDate(value) {
  if (!value) {
    return "9 April";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "9 April";
  }

  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long"
  }).format(date);
}

export function BookingSuccessPage() {
  const { bookingId } = useParams();
  const location = useLocation();

  const { user } = useAuth();
  const { bookings, getHotel } = useAppData();

  const [hotel, setHotel] = useState(null);

  const booking = useMemo(
    () => bookings.find((item) => String(item.id) === String(bookingId)) || null,
    [bookingId, bookings]
  );

  useEffect(() => {
    const targetHotelId = location.state?.hotelId || booking?.hotelId;

    if (!targetHotelId) {
      return;
    }

    getHotel(targetHotelId)
      .then((result) => setHotel(result))
      .catch(() => setHotel(null));
  }, [booking?.hotelId, getHotel, location.state?.hotelId]);

  const guestName =
    location.state?.guestName || booking?.travelerName || user?.fullName || "YourName";
  const hotelName = hotel?.name || location.state?.hotelName || "Tourist Hotel";
  const arrivalDate = formatArrivalDate(location.state?.checkIn || booking?.checkIn);

  return (
    <section className="min-h-screen bg-white">
      <header className="border-b border-[#ececf2] px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between">
          <Link to="/" className="text-[18px] font-semibold text-[#2f2f39]">
            Hotel for <span className="text-[#5b24ea]">you.</span>
          </Link>

          <Link
            to="/"
            className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#e7e7ec] text-[#494957] transition hover:border-[#d6d6de]"
            aria-label="Close confirmation"
          >
            <X className="h-4 w-4" strokeWidth={1.9} />
          </Link>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1120px] flex-col items-center px-4 py-8 sm:px-8 sm:py-10">
        <div className="w-full max-w-[490px] rounded-[14px] border border-[#e7e7ec] bg-white px-5 py-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)] sm:px-8">
          <div className="text-[18px] font-semibold text-[#2f2f39]">
            Hotel for <span className="text-[#5b24ea]">you.</span>
          </div>

          <p className="mt-6 text-[16px] text-[#3f3f47]">Thank you {guestName}!</p>

          <div className="mt-4 flex items-center gap-2 text-[17px] font-semibold text-[#5b24ea]">
            <CircleCheckBig className="h-5 w-5" strokeWidth={2} />
            <span>Your booking has been successfully confirmed!</span>
          </div>

          <div className="mt-6 space-y-4 text-[13px] leading-[1.7] text-[#6f6f7b]">
            <div className="flex items-start gap-3">
              <Check className="mt-[2px] h-4 w-4 shrink-0 text-[#6f6f7b]" strokeWidth={2.2} />
              <span>{hotelName} is waiting for you {arrivalDate}</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="mt-[2px] h-4 w-4 shrink-0 text-[#6f6f7b]" strokeWidth={2.2} />
              <span>The payment for the booking is made upon arrival at the hotel.</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="mt-[2px] h-4 w-4 shrink-0 text-[#6f6f7b]" strokeWidth={2.2} />
              <span>You can cancel your booking free of charge until 0 date 00:00 time</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="mt-[2px] h-4 w-4 shrink-0 text-[#6f6f7b]" strokeWidth={2.2} />
              <span>
                Get in touch with the manager for{" "}
                <span className="text-[#5b24ea]">canceling the booking</span> or for{" "}
                <span className="text-[#5b24ea]">any queries</span>
              </span>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-[48px] min-w-[280px] items-center justify-center gap-3 rounded-full bg-[linear-gradient(90deg,#6f3cff_0%,#5b24ea_100%)] px-8 text-[13px] font-semibold text-white shadow-[0_18px_40px_rgba(91,36,234,0.28)] transition hover:opacity-95"
            >
              <span>Save PDF confirmation</span>
              <Download className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="text-[18px] leading-none tracking-[0.22em] text-[#5b24ea]">****</div>
          <div className="mt-2 text-[18px] font-semibold text-[#5b24ea] sm:text-[22px]">
            {hotelName}
          </div>
          <div className="mt-1 text-[13px] text-[#8f8f98]">(380) 555-0103</div>

          <Link
            to={hotel ? `/hotel/${hotel.id}` : "/search"}
            className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-[#5b24ea]"
          >
            <span>Show the route</span>
            <Route className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
