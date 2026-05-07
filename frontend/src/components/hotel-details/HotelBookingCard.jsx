import { Link } from "react-router-dom";

const locationIcon = "/assets/icons/location.svg";
const crownIcon = "/assets/icons/crown.svg";
const cityIcon = "/assets/icons/rank.svg";
const comfortIcon = "/assets/icons/coffee.svg";
const arrowRightIcon = "/assets/icons/arrowRight.svg";

function InfoTag({ icon, label }) {
  return (
    <div className="flex items-center gap-2 text-[13px] leading-none text-[#8B8B97]">
      <img src={icon} alt="" className="h-[16px] w-[16px] object-contain opacity-80" />
      <span>{label}</span>
    </div>
  );
}

export function HotelBookingCard({ hotel, selectedRoom, review }) {
  return (
    <aside className="w-full rounded-[20px] px-0 pb-0 pt-0 md:px-6 md:pb-5 md:pt-4">
      <div className="flex flex-col items-center gap-5 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <div>
          <div className="flex items-baseline justify-center gap-2 md:justify-start">
            <span className="text-[18px] font-semibold leading-none text-[#5B35F2] md:text-[26px]">
              {Math.round(hotel.pricePerNight || 85)}$
            </span>
            <span className="text-[16px] font-normal leading-none text-[#6F6F7B]">
              per night
            </span>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2 text-[13px] uppercase leading-none text-[#8C8C98] md:justify-start">
            <img src={locationIcon} alt="" className="h-[16px] w-[16px] object-contain" />
            <span className="text-[13px]">{hotel.address || "LVIV STREET 8 | KIYV"}</span>
          </div>
        </div>

        <Link
          to={`/booking/${hotel.id}${selectedRoom ? `?roomId=${selectedRoom.id}` : ""}`}
          className="shrink-0"
        >
          <button
            type="button"
            className="flex h-[56px] w-[148px] items-center justify-center rounded-full text-[16px] font-semibold text-white shadow-[0_18px_40px_rgba(91,36,234,0.28)] transition"
            style={{ background: 'linear-gradient(90deg,#6f3cff 0%,#5b24ea 100%)' }}
          >
            BOOK
          </button>
        </Link>
      </div>

      <p className="mt-6 max-w-[390px] text-[14px] leading-[1.85] text-[#757684]">
        {hotel.description ||
          "Located in the heart of Kiev, our hotel offers a prime location for exploring the city's rich history and culture. With luxurious accommodations and top-notch amenities, we provide a comfortable and relaxing stay for all our guests. Whether you're traveling for business or leisure, our attentive staff is always on hand to assist with any needs you may have."}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <InfoTag icon={crownIcon} label="popular" />
        <InfoTag icon={cityIcon} label="city centre" />
        <InfoTag icon={comfortIcon} label="comfortable" />
      </div>

      <div className="mt-5 border-t border-[#E7E7EC]" />

      <div className="mt-6 rounded-[14px] border border-[#E7E7EC] bg-white px-4 pb-4 pt-5 shadow-[0_8px_18px_rgba(15,23,42,0.05)]">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <img
              src={review?.avatar || "https://i.pravatar.cc/80?img=12"}
              alt={review?.author || "Name"}
              className="h-[40px] w-[40px] rounded-full object-cover"
            />

            <div>
              <div className="text-[14px] font-semibold leading-none text-[#2F2F39]">
                {review?.author || "Name"}
              </div>
              <div className="mt-2 text-[13px] leading-none text-[#9A9AA6]">
                {review?.hotelName || "Hotel Name"}
              </div>
            </div>
          </div>

          <div className="pt-[2px] text-[13px] leading-none text-[#9A9AA6]">
            {review?.relativeDate || "19 days ago"}
          </div>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <p className="max-w-[250px] text-[14px] leading-[1.8] text-[#4D4E59]">
            {review?.comment ||
              "Lorem ipsum dolor sit amet consectetur. Facilisis nulla eu. Ac netus tincidunt sed."}
          </p>

          <button
            type="button"
            className="mt-1 shrink-0 text-[#7E7E8C]"
            aria-label="Open review"
          >
            <img src={arrowRightIcon} alt="" className="h-[14px] w-[14px] object-contain" />
          </button>
        </div>
      </div>
    </aside>
  );
}
