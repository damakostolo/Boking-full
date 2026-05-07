import { useEffect, useMemo, useState } from "react";
import { Button } from "../components/ui/Button";
import { CameraGlyph, EditGlyph } from "../components/ui/FigmaGlyphs";
import { InputField } from "../components/ui/InputField";
import { formatDate, formatPrice } from "../utils/formatters";
import { CURRENCIES, COUNTRIES } from "../utils/constants";
import { useAuth } from "../hooks/useAuth";
import { useAppData } from "../hooks/useAppData";

export function AccountPage() {
  const { user, updateProfile } = useAuth();
  const { bookings, myReviews, cancelBooking, searchHotels } = useAppData();

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [hotelMap, setHotelMap] = useState({});

  const [form, setForm] = useState({
    phone: user?.phone || "",
    email: user?.email || "",
    country: user?.country || "Ukraine",
    preferredCurrency: user?.preferredCurrency || "USD",
    birthday: user?.birthday || ""
  });

  useEffect(() => {
    setForm({
      phone: user?.phone || "",
      email: user?.email || "",
      country: user?.country || "Ukraine",
      preferredCurrency: user?.preferredCurrency || "USD",
      birthday: user?.birthday || ""
    });
  }, [user]);

  useEffect(() => {
    searchHotels({ sortBy: "rating_desc" })
      .then((result) => {
        const map = Object.fromEntries((result.items || []).map((item) => [item.id, item]));
        setHotelMap(map);
      })
      .catch(() => {
        setHotelMap({});
      });
  }, [searchHotels]);

  const upcomingBookings = useMemo(
    () => bookings.filter((item) => item.status === "confirmed"),
    [bookings]
  );

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSaveProfile(event) {
    event.preventDefault();
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await updateProfile({
        fullName: user?.fullName,
        phone: form.phone,
        country: form.country,
        preferredCurrency: form.preferredCurrency,
        birthday: form.birthday
      });
      setSuccess("Profile updated");
    } catch (apiError) {
      setError(apiError.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h1 className="text-[32px] font-bold leading-none text-brand-700">Your Account</h1>

      <div className="mt-8 grid gap-8 xl:grid-cols-[800px_352px]">
        <form onSubmit={handleSaveProfile} className="figma-frame p-8">
          <div className="grid gap-8 md:grid-cols-[272px_1fr]">
            <div className="h-[248px] rounded-[8px] bg-[#d9e2ec]" />
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-[24px] font-semibold text-[#111a24]">{user?.fullName}</h2>
                <span className="inline-flex h-6 w-6 items-center justify-center text-[#6b7b93]">
                  <EditGlyph className="h-4 w-4" />
                </span>
              </div>
              <button
                type="button"
                className="mt-6 inline-flex h-8 items-center gap-3 rounded-[8px] border border-[#d9e2ec] px-4 text-[13px] font-medium text-[#111a24]"
              >
                <span>Change the photo</span>
                <CameraGlyph className="h-4 w-4 text-brand-700" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <InputField
              label=""
              placeholder="Your phone number"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
            />
            <InputField
              label=""
              placeholder="Your email"
              value={form.email}
              readOnly
              onChange={(event) => updateField("email", event.target.value)}
            />
            <label className="block">
              <span className="sr-only">Country</span>
              <select
                className="input-shell"
                value={form.country}
                onChange={(event) => updateField("country", event.target.value)}
              >
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="sr-only">Preferred currency</span>
              <select
                className="input-shell"
                value={form.preferredCurrency}
                onChange={(event) => updateField("preferredCurrency", event.target.value)}
              >
                {CURRENCIES.map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </label>
            <InputField
              label=""
              type="date"
              value={form.birthday}
              onChange={(event) => updateField("birthday", event.target.value)}
            />
          </div>

          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <p className="figma-muted-text">*Has to be confirmed</p>
            <p className="figma-muted-text">*Has to be confirmed</p>
          </div>
          <p className="mt-5 figma-muted-text">Enter your date of birth</p>
          <p className="mt-3 max-w-[256px] text-[12px] leading-[1.45] text-[#6b7b93]">
            You will not be able to change your birthday date after confirmation
          </p>

          {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
          {success ? <p className="mt-3 text-sm text-emerald-700">{success}</p> : null}

          <Button type="submit" className="mt-6 h-14 min-w-[248px]" disabled={saving}>
            {saving ? "Saving..." : "Save profile"}
          </Button>
        </form>

        <article className="figma-frame p-8">
          <p className="text-[14px] leading-[1.7] text-[#405165]">
            Your name will be the only visible information to other users. All other details will remain private and will be utilized to suggest the best offers for you and simplify the booking process.
          </p>
        </article>
      </div>

      <div className="mt-8">
        <h2 className="text-[20px] font-semibold text-[#111a24]">Your bookings</h2>
        <article className="figma-frame mt-6 p-8">
          {upcomingBookings.length ? (
            upcomingBookings.slice(0, 1).map((booking) => {
              const hotel = hotelMap[booking.hotelId];
              return (
                <div key={booking.id} className="grid gap-6 md:grid-cols-[312px_1fr]">
                  <div className="h-[176px] rounded-[8px] bg-[#d9e2ec]" />
                  <div>
                    <p className="text-[16px] font-semibold text-[#111a24]">
                      Suite with a queen-size bed
                    </p>
                    <p className="mt-4 text-[14px] text-[#405165]">Bed: queen-sized bed 1 | double bed 1</p>
                    <p className="mt-2 text-[14px] text-[#405165]">
                      {hotel?.name || booking.hotelId}
                    </p>
                    <p className="mt-2 text-[12px] text-[#6b7b93]">
                      {formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}
                    </p>
                    <p className="mt-2 text-[14px] font-semibold text-[#111a24]">
                      {formatPrice(booking.totalPrice, booking.currency || "USD")}
                    </p>
                    <Button
                      variant="secondary"
                      className="mt-4 h-10 !px-4 !py-0"
                      onClick={() => cancelBooking(booking.id)}
                    >
                      Cancel booking
                    </Button>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-[14px] text-[#6b7b93]">No upcoming bookings yet.</p>
          )}
        </article>
      </div>

      <div className="mt-8">
        <h2 className="text-[20px] font-semibold text-[#111a24]">Your reviews</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          {myReviews.length ? (
            myReviews.slice(0, 3).map((review) => (
              <div key={review.id} className="figma-frame p-8">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-full bg-[#d9e2ec]" />
                  <div>
                    <p className="text-[14px] font-semibold text-[#111a24]">Name</p>
                    <p className="mt-1 text-[12px] text-[#6b7b93]">
                      {hotelMap[review.hotelId]?.name || "Hotel Name"}
                    </p>
                  </div>
                </div>
                <p className="mt-6 text-[14px] leading-[1.55] text-[#405165]">{review.text}</p>
              </div>
            ))
          ) : (
            <p className="text-[14px] text-[#6b7b93]">No reviews yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
