import { ChevronLeft } from "lucide-react";
import airplaneIcon from "../../../public/assets/icons/airplane.svg";
import calendarIcon from "../../../public/assets/icons/calendar.svg";
import profileIcon from "../../../public/assets/icons/profile2user.svg";
import starHotelIcon from "../../../public/assets/icons/starHotelDetal.svg";

function HeaderInfoCard({ icon, title, dots = true }) {
  return (
    <div className="flex h-[66px] min-w-[90px] flex-col items-center justify-center rounded-[12px] border border-[#E7E7EF] bg-white px-4 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
      <img src={icon} alt="" className="mb-1 h-4 w-4 object-contain" />
      <span className="text-[14px] font-medium leading-[18px] text-[#5B35F2]">
        {title}
      </span>
      {dots ? (
        <span className="mt-[2px] text-[10px] leading-none tracking-[2px] text-[#5B35F2]">
          •••
        </span>
      ) : null}
    </div>
  );
}

export function HotelDetailsHeader({
  hotel,
  onBack,
  locationLabel = "Kyiv",
  dateLabel = "Apr 9-11",
  guestsLabel = "2 ad. 1 ch.",
}) {
  return (
    <header className="w-full border-b border-[#F0F0F4] bg-white">
      <div className="mx-auto flex h-[110px] max-w-[1240px] items-center justify-between px-5">
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onBack}
            className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#D9D9E3] text-[#2B2B33] transition hover:border-[#5B35F2] hover:text-[#5B35F2]"
            aria-label="Go back"
          >
            <ChevronLeft size={20} strokeWidth={1.75} />
          </button>

          <div className="flex items-center gap-4">
            <HeaderInfoCard icon={airplaneIcon} title={locationLabel} />
            <HeaderInfoCard icon={calendarIcon} title={dateLabel} />
            <HeaderInfoCard icon={profileIcon} title={guestsLabel} />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <img
            src={starHotelIcon}
            alt=""
            className="mb-1 h-[10px] w-[42px] object-contain"
          />
          <h1 className="text-[24px] font-semibold leading-[30px] tracking-[-0.02em] text-[#4E2EEA]">
            {hotel?.name || "Tourist Hotel"}
          </h1>
          <p className="mt-1 text-[13px] leading-[16px] text-[#8B8B97]">
            {hotel?.phone || "(380) 555-0103"}
          </p>
        </div>

        <div className="flex items-start gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-[#5B35F2] text-[14px] font-medium text-[#5B35F2]">
              {(hotel?.rating || 7.9).toFixed(1)}
            </div>

            <div className="flex flex-col leading-none">
              <span className="text-[12px] text-[#8B8B97]">reviews</span>
              <span className="mt-1 text-[13px] font-medium text-[#5C5C68]">
                {hotel?.reviewCount || 345}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="flex flex-col items-center text-[#5B35F2]"
          >
            <span className="text-[13px] font-medium leading-none">check</span>
            <span className="mt-[6px] text-[16px] leading-none">⌄</span>
          </button>
        </div>
      </div>
    </header>
  );
}