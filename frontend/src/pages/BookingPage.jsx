import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  ChevronDown,
  MapPin,
  Users,
  Wifi,
  Waves,
  X
} from "lucide-react";
import { ErrorState } from "../components/ui/ErrorState";
import { Loader } from "../components/ui/Loader";
import { useAppData } from "../hooks/useAppData";
import { useAuth } from "../hooks/useAuth";
import { validateEmail, validateRequired } from "../utils/validators";

const DEFAULT_CHECK_IN = "2026-04-09";
const DEFAULT_CHECK_OUT = "2026-04-11";

function splitFullName(fullName = "") {
  const [firstName = "", ...rest] = String(fullName).trim().split(/\s+/);
  return {
    firstName,
    lastName: rest.join(" ")
  };
}

function formatSidebarDates(checkIn, checkOut) {
  if (!checkIn || !checkOut) {
    return "Apr 9-11";
  }

  const start = new Date(checkIn);
  const finish = new Date(checkOut);

  if (Number.isNaN(start.getTime()) || Number.isNaN(finish.getTime())) {
    return "Apr 9-11";
  }

  const month = new Intl.DateTimeFormat("en-US", { month: "short" }).format(start);
  const startDay = start.getDate();
  const endDay = finish.getDate();

  return `${month} ${startDay}-${endDay}`;
}

function FieldNote({ children }) {
  return <p className="text-[12px] leading-[1.7] text-[#8f8f98]">{children}</p>;
}

function BookingInput({
  as = "input",
  error,
  className = "",
  wrapperClassName = "",
  ...props
}) {
  const Tag = as;

  return (
    <div className={wrapperClassName}>
      <Tag
        className={[
          "h-[48px] w-full rounded-full border bg-white px-5 text-[13px] text-[#2f2f39] outline-none transition",
          error
            ? "border-[#ff7f7f] focus:border-[#ff7f7f]"
            : "border-[#e7e7ec] focus:border-[#5b24ea] focus:ring-2 focus:ring-[#5b24ea]/10",
          className
        ].join(" ")}
        {...props}
      />
      {error ? <p className="mt-2 text-[11px] text-[#e05454]">{error}</p> : null}
    </div>
  );
}

function SelectField({ error, className = "", children, ...props }) {
  return (
    <div className="relative">
      <BookingInput
        as="select"
        error={error}
        className={`appearance-none pr-11 ${className}`.trim()}
        {...props}
      >
        {children}
      </BookingInput>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8f8f98]" />
    </div>
  );
}

function DetailChip({ icon: Icon, label, accent = false }) {
  return (
    <div className={`flex items-center gap-2 text-[12px] ${accent ? "text-[#5b24ea]" : "text-[#7f7f89]"}`}>
      <Icon className="h-4 w-4" strokeWidth={1.7} />
      <span>{label}</span>
    </div>
  );
}

function SidebarPill({ icon: Icon, label }) {
  return (
    <div className="flex min-h-[56px] items-center gap-3 rounded-[14px] border border-[#ececf2] bg-white px-4 py-3 shadow-[0_10px_24px_rgba(15,23,42,0.05)] xl:block xl:min-h-[92px] xl:w-[72px] xl:px-0 xl:py-4 xl:text-center">
      <Icon className="mx-auto h-[16px] w-[16px] text-[#8a8a95]" strokeWidth={1.8} />
      <div className="text-[12px] font-medium text-[#5b24ea] xl:mt-3">{label}</div>
      <div className="hidden text-[12px] leading-none text-[#5b24ea] xl:mt-2 xl:block">...</div>
    </div>
  );
}

function ChoiceCard({ checked, label, note, type = "checkbox", onClick, fullWidth = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "flex min-h-[56px] items-center gap-4 rounded-[12px] border border-[#e7e7ec] bg-white px-4 py-4 text-left shadow-[0_8px_22px_rgba(15,23,42,0.05)] transition hover:border-[#d8d8e2]",
        fullWidth ? "w-full" : "w-full sm:w-auto sm:flex-1"
      ].join(" ")}
      aria-pressed={checked}
      role={type}
    >
      <span
        className={[
          "flex h-[18px] w-[18px] items-center justify-center rounded-full border",
          checked ? "border-[#5b24ea]" : "border-[#b7b7c4]"
        ].join(" ")}
      >
        {checked ? <span className="h-[8px] w-[8px] rounded-full bg-[#5b24ea]" /> : null}
      </span>
      <span className="text-[12px] leading-[1.6] text-[#7f7f89]">
        {label}
        {note ? <span className="text-[#5b24ea]"> {note}</span> : null}
      </span>
    </button>
  );
}

export function BookingPage() {
  const { hotelId } = useParams();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { user, isAuthenticated } = useAuth();
  const { getHotel, createBooking } = useAppData();

  const nameParts = useMemo(() => splitFullName(user?.fullName), [user?.fullName]);

  const [hotel, setHotel] = useState(null);
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    firstName: nameParts.firstName,
    lastName: nameParts.lastName,
    email: user?.email || "",
    confirmEmail: user?.email || "",
    confirmEmailRepeat: user?.email || "",
    password: "",
    country: user?.country || "",
    phone: user?.phone || "",
    cityGuide: true,
    flexibleBooking: true,
    confirmationMethod: "call",
    cardType: "",
    cardNumber: "",
    expiry: "",
    agreement: true
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      firstName: prev.firstName || nameParts.firstName,
      lastName: prev.lastName || nameParts.lastName,
      email: prev.email || user?.email || "",
      confirmEmail: prev.confirmEmail || user?.email || "",
      confirmEmailRepeat: prev.confirmEmailRepeat || user?.email || "",
      country: prev.country || user?.country || "",
      phone: prev.phone || user?.phone || ""
    }));
  }, [nameParts.firstName, nameParts.lastName, user?.country, user?.email, user?.phone]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(`/auth/sign-in?redirect=${encodeURIComponent(`/booking/${hotelId}${location.search}`)}`);
      return;
    }

    async function load() {
      try {
        setLoading(true);
        setError("");

        const hotelResult = await getHotel(hotelId);
        setHotel(hotelResult);

        const roomId = searchParams.get("roomId");
        const selectedRoom =
          hotelResult.rooms.find((item) => item.id === roomId) || hotelResult.rooms[0] || null;

        setRoom(selectedRoom);
      } catch (apiError) {
        setError(apiError.message || "Failed to load booking data");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [getHotel, hotelId, isAuthenticated, location.search, navigate, searchParams]);

  const stayDetails = useMemo(() => {
    const checkIn = searchParams.get("checkIn") || DEFAULT_CHECK_IN;
    const checkOut = searchParams.get("checkOut") || DEFAULT_CHECK_OUT;
    const adults = Number(searchParams.get("adults") || 2);
    const children = Number(searchParams.get("children") || 1);
    const guests = Number(searchParams.get("guests") || adults + children || 3);

    return {
      checkIn,
      checkOut,
      adults,
      children,
      guests
    };
  }, [searchParams]);

  const roomMaxGuests = useMemo(() => Math.max(stayDetails.guests, 3), [stayDetails.guests]);
  const sidebarDateLabel = useMemo(
    () => formatSidebarDates(stayDetails.checkIn, stayDetails.checkOut),
    [stayDetails.checkIn, stayDetails.checkOut]
  );

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function validateCurrentStep(currentStep = step) {
    const nextErrors = {};

    if (currentStep === 1) {
      nextErrors.firstName = validateRequired(form.firstName, "Name");
      nextErrors.lastName = validateRequired(form.lastName, "Surname");
      nextErrors.email = validateEmail(form.email);
      nextErrors.confirmEmail = !form.confirmEmail
        ? "Confirm email is required"
        : form.confirmEmail !== form.email
          ? "Emails do not match"
          : "";
      nextErrors.confirmEmailRepeat = !form.confirmEmailRepeat
        ? "Confirm email is required"
        : form.confirmEmailRepeat !== form.email
          ? "Emails do not match"
          : "";
    }

    if (currentStep === 2) {
      nextErrors.country = validateRequired(form.country, "Country");
      nextErrors.phone = validateRequired(form.phone, "Phone number");
    }

    if (currentStep === 3) {
      nextErrors.cardType = validateRequired(form.cardType, "Card type");
      nextErrors.cardNumber = validateRequired(form.cardNumber, "Card number");
      nextErrors.expiry = validateRequired(form.expiry, "Month | Date");
      nextErrors.agreement = form.agreement ? "" : "Agreement is required";
    }

    setFieldErrors((prev) => ({ ...prev, ...nextErrors }));
    return !Object.values(nextErrors).some(Boolean);
  }

  function handleContinue() {
    if (!validateCurrentStep()) {
      return;
    }

    setStep((prev) => Math.min(prev + 1, 3));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!room || !validateCurrentStep(3)) {
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const travelerName = `${form.firstName} ${form.lastName}`.trim();

      const booking = await createBooking({
        hotelId,
        roomId: room.id,
        checkIn: stayDetails.checkIn,
        checkOut: stayDetails.checkOut,
        guests: stayDetails.guests,
        travelerFirstName: form.firstName,
        travelerLastName: form.lastName,
        travelerName,
        contactEmail: form.email,
        contactPhone: form.phone,
        country: form.country,
        cityGuide: form.cityGuide,
        flexibleBooking: form.flexibleBooking,
        confirmationMethod: form.confirmationMethod,
        cardType: form.cardType,
        cardNumber: form.cardNumber,
        expiry: form.expiry
      });

      navigate(`/booking/success/${booking.id}`, {
        state: {
          hotelId,
          hotelName: hotel?.name,
          guestName: travelerName,
          checkIn: stayDetails.checkIn
        }
      });
    } catch (apiError) {
      setError(apiError.message || "Booking failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <section className="px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-[1100px]">
          <Loader label="Preparing booking form" />
        </div>
      </section>
    );
  }

  if (error && !hotel) {
    return (
      <section className="px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-[1100px]">
          <ErrorState message={error} onRetry={() => navigate("/search")} />
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-white px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => (step > 1 ? setStep((prev) => prev - 1) : navigate(-1))}
            className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#e7e7ec] text-[#494957] transition hover:border-[#d6d6de]"
            aria-label="Go back"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.9} />
          </button>

          <Link
            to={hotel ? `/hotel/${hotel.id}` : "/search"}
            className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#e7e7ec] text-[#494957] transition hover:border-[#d6d6de]"
            aria-label="Close booking"
          >
            <X className="h-4 w-4" strokeWidth={1.9} />
          </Link>
        </div>

        <div className="grid gap-6 xl:grid-cols-[72px_minmax(0,1fr)]">
          <aside className="flex gap-3 xl:flex-col">
            <SidebarPill icon={MapPin} label={hotel?.city || "Kyiv"} />
            <SidebarPill icon={CalendarDays} label={sidebarDateLabel} />
            <SidebarPill
              icon={Users}
              label={`${stayDetails.adults} ad. ${stayDetails.children} ch.`}
            />
          </aside>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="overflow-hidden rounded-[14px] border border-[#e7e7ec] bg-white shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
              <div className="grid md:grid-cols-[196px_minmax(0,1fr)]">
                <img
                  src={room?.image || hotel?.images?.[0]}
                  alt={room?.name || hotel?.name || "Hotel room"}
                  className="h-[170px] w-full object-cover md:h-full"
                />

                <div className="p-5">
                  <h1 className="text-[16px] font-semibold leading-[1.35] text-[#2f2f39]">
                    {room?.name || "Suite with a queen-size bed"}
                  </h1>

                  <div className="mt-4 grid gap-3">
                    <DetailChip
                      icon={BedDouble}
                      label={`Bed: ${String(room?.beds || "queen-sized bed 1 | double bed 1").toLowerCase()}`}
                    />
                    <DetailChip icon={Users} label={`Guests: maximum ${roomMaxGuests}`} />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                    <DetailChip icon={Wifi} label="free wi-fi" />
                    <DetailChip icon={Bath} label="bath" />
                    <DetailChip icon={Waves} label="private pool" />
                    <DetailChip icon={Check} label="FREE cancellation" accent />
                  </div>
                </div>
              </div>
            </div>

            <div
              className={[
                "rounded-[14px] border bg-white px-5 py-6 shadow-[0_12px_30px_rgba(15,23,42,0.06)] sm:px-8 sm:py-8",
                step === 3 ? "border-[#2d8cff] ring-1 ring-[#2d8cff]/20" : "border-[#e7e7ec]"
              ].join(" ")}
            >
              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
                <div className="text-[18px] font-semibold leading-none text-[#5b24ea]">{step}/3</div>
                <div className="text-center text-[18px] font-semibold leading-none text-[#5b24ea]">
                  Booking
                </div>
                <div />
              </div>

              {step === 1 ? (
                <div className="mt-7 space-y-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <BookingInput
                      placeholder="Name"
                      value={form.firstName}
                      onChange={(event) => updateField("firstName", event.target.value)}
                      error={fieldErrors.firstName}
                    />
                    <BookingInput
                      placeholder="Surname"
                      value={form.lastName}
                      onChange={(event) => updateField("lastName", event.target.value)}
                      error={fieldErrors.lastName}
                    />
                  </div>

                  <div className="grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
                    <BookingInput
                      placeholder="Email"
                      type="email"
                      value={form.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      error={fieldErrors.email}
                    />
                    <FieldNote>
                      To this address, we will send a confirmation and a guide to the city!
                    </FieldNote>
                  </div>

                  <div className="max-w-[280px]">
                    <BookingInput
                      placeholder="Confirm email"
                      type="email"
                      value={form.confirmEmail}
                      onChange={(event) => updateField("confirmEmail", event.target.value)}
                      error={fieldErrors.confirmEmail}
                    />
                  </div>

                  <div className="max-w-[280px]">
                    <BookingInput
                      placeholder="Confirm email"
                      type="email"
                      value={form.confirmEmailRepeat}
                      onChange={(event) => updateField("confirmEmailRepeat", event.target.value)}
                      error={fieldErrors.confirmEmailRepeat}
                    />
                  </div>

                  <div className="grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
                    <div className="max-w-[280px]">
                      <BookingInput
                        placeholder="choose a password for your booking"
                        type="password"
                        value={form.password}
                        onChange={(event) => updateField("password", event.target.value)}
                      />
                    </div>
                    <FieldNote>It&apos;s optional, but it&apos;s safer!</FieldNote>
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="mt-7 space-y-8">
                  <div className="max-w-[280px]">
                    <SelectField
                      value={form.country}
                      onChange={(event) => updateField("country", event.target.value)}
                      error={fieldErrors.country}
                    >
                      <option value="">Country</option>
                      <option value="Ukraine">Ukraine</option>
                      <option value="Poland">Poland</option>
                      <option value="Germany">Germany</option>
                      <option value="France">France</option>
                      <option value="Italy">Italy</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Spain">Spain</option>
                    </SelectField>
                  </div>

                  <div className="grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
                    <div className="max-w-[280px]">
                      <BookingInput
                        placeholder="Phone number"
                        value={form.phone}
                        onChange={(event) => updateField("phone", event.target.value)}
                        error={fieldErrors.phone}
                      />
                    </div>
                    <FieldNote>In order for the administration to be able to contact you</FieldNote>
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="mt-7 space-y-5">
                  <div className="grid items-center gap-4 md:grid-cols-[minmax(0,220px)_1fr]">
                    <div className="max-w-[220px]">
                      <SelectField
                        value={form.cardType}
                        onChange={(event) => updateField("cardType", event.target.value)}
                        error={fieldErrors.cardType}
                      >
                        <option value="">Type of your debit card</option>
                        <option value="Visa">Visa</option>
                        <option value="Mastercard">Mastercard</option>
                        <option value="Maestro">Maestro</option>
                      </SelectField>
                    </div>
                    <button
                      type="button"
                      className="justify-self-start text-[12px] font-medium text-[#5b24ea]"
                    >
                      No card?
                    </button>
                  </div>

                  <div className="grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
                    <div className="max-w-[280px]">
                      <BookingInput
                        placeholder="Credit or debit card number"
                        value={form.cardNumber}
                        onChange={(event) => updateField("cardNumber", event.target.value)}
                        error={fieldErrors.cardNumber}
                      />
                    </div>
                    <FieldNote>Required to confirm your booking</FieldNote>
                  </div>

                  <div className="max-w-[160px]">
                    <BookingInput
                      placeholder="Month | Date"
                      value={form.expiry}
                      onChange={(event) => updateField("expiry", event.target.value)}
                      error={fieldErrors.expiry}
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {step === 1 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <ChoiceCard
                  checked={form.cityGuide}
                  label="I want to get a city guide!"
                  onClick={() => updateField("cityGuide", !form.cityGuide)}
                />
                <ChoiceCard
                  checked={form.flexibleBooking}
                  label="the ability to change the booking"
                  note="(until 00.00 2023)"
                  onClick={() => updateField("flexibleBooking", !form.flexibleBooking)}
                />
              </div>
            ) : null}

            {step === 2 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <ChoiceCard
                  type="radio"
                  checked={form.confirmationMethod === "call"}
                  label="Call me to confirm  booking!"
                  onClick={() => updateField("confirmationMethod", "call")}
                />
                <ChoiceCard
                  type="radio"
                  checked={form.confirmationMethod === "email"}
                  label="Send me an email to confirm  booking!"
                  onClick={() => updateField("confirmationMethod", "email")}
                />
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-2">
                <ChoiceCard
                  checked={form.agreement}
                  label="I agree to the general booking conditions and privacy policy"
                  onClick={() => updateField("agreement", !form.agreement)}
                  fullWidth
                />
                {fieldErrors.agreement ? (
                  <p className="text-[11px] text-[#e05454]">{fieldErrors.agreement}</p>
                ) : null}
              </div>
            ) : null}

            {error ? <p className="text-center text-[12px] text-[#e05454]">{error}</p> : null}

            {step < 3 ? (
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={handleContinue}
                  className="inline-flex h-[48px] min-w-[264px] items-center justify-center rounded-full bg-[linear-gradient(90deg,#6f3cff_0%,#5b24ea_100%)] px-8 text-[13px] font-semibold text-white shadow-[0_18px_40px_rgba(91,36,234,0.28)] transition hover:opacity-95"
                >
                  Contunie
                </button>
              </div>
            ) : (
              <div className="space-y-4 pt-1">
                <div className="flex justify-center">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-[48px] min-w-[264px] items-center justify-center rounded-full bg-[linear-gradient(90deg,#6f3cff_0%,#5b24ea_100%)] px-8 text-[13px] font-semibold uppercase tracking-[0.02em] text-white shadow-[0_18px_40px_rgba(91,36,234,0.28)] transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? "SAVING..." : "COMPLETE THE BOOKING"}
                  </button>
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex h-[44px] min-w-[264px] items-center justify-center rounded-full border border-[#6a33f2] bg-white px-8 text-[13px] font-semibold text-[#5b24ea] transition hover:bg-[#faf8ff]"
                  >
                    Check the data before submitting
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
