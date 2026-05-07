import { useNavigate } from "react-router-dom";
import { ChevronDown, ChevronLeft } from "lucide-react";

const airplaneIcon = "/assets/icons/airplane.svg";
const calendarIcon = "/assets/icons/calendar.svg";
const profileIcon = "/assets/icons/profile2user.svg";
const starHotelIcon = "/assets/icons/starHotelDetal.svg";

function HeaderChip({ icon, label }) {
  return (
    <div className="flex h-[58px] flex-1 min-w-0 flex-col items-center justify-center rounded-[12px] border border-[#E8E8EE] bg-white px-2 md:h-[64px] md:w-[84px] md:flex-none">
      <img src={icon} alt="" className="h-[16px] w-[16px] object-contain opacity-80" />
      <div className="mt-[6px] text-[13px] font-normal leading-none text-[#5B35F2] md:text-[14px]">
        {label}
      </div>
      <div className="mt-[6px] text-[10px] leading-none tracking-[2px] text-[#5B35F2]">...</div>
    </div>
  );
}

export function HotelHeroHeader({ hotel = {} }) {
  const navigate = useNavigate();

  return (
    <header className="w-full bg-white">
      <div className="mx-auto max-w-[1280px] px-0 md:grid md:h-[122px] md:grid-cols-[72px_1fr_180px] md:items-center md:gap-4 md:px-5">
        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#D9DAE3] bg-white text-[#4D4E5C] transition hover:text-[#5B35F2]"
          >
            <ChevronLeft size={20} strokeWidth={1.8} />
          </button>
        </div>

        <div className="md:grid md:grid-cols-[290px_1fr] md:items-center">
          <div className="flex flex-col items-center justify-center">
            <img src={starHotelIcon} alt="" className="h-[10px] w-[44px] object-contain" />

            <h1 className="mt-[8px] text-center text-[22px] font-semibold leading-none tracking-[-0.03em] text-[#4E2EEA] md:text-[28px]">
              {hotel.name || "Tourist Hotel"}
            </h1>

            <p className="mt-[8px] text-[13px] leading-none text-[#8D8E9B]">
              {hotel.phone || "(380) 555-0103"}
            </p>

            <div className="mt-4 flex items-center gap-3 md:hidden">
              <div className="flex items-center gap-2">
                <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#5B35F2] text-[14px] font-medium text-[#5B35F2]">
                  {Number(hotel.rating || 7.9).toFixed(1)}
                </div>

                <div className="leading-none">
                  <div className="text-[12px] text-[#8D8E9B]">reviews</div>
                  <div className="mt-[6px] text-[13px] font-normal text-[#6A6B78]">
                    {hotel.reviewCount || 345}
                  </div>
                </div>
              </div>

              <button type="button" className="flex items-center gap-1 text-[#5B35F2]">
                <span className="text-[13px] font-normal leading-none">check</span>
                <ChevronDown size={16} strokeWidth={1.8} />
              </button>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3 md:mt-0 md:gap-6">
            <HeaderChip icon={airplaneIcon} label={hotel.city || "Kyiv"} />
            <HeaderChip icon={calendarIcon} label={hotel.dateLabel || "Apr 9-11"} />
            <HeaderChip icon={profileIcon} label={hotel.guestsLabel || "2 ad. 1 ch."} />
          </div>
        </div>

        <div className="hidden items-center justify-end gap-4 md:flex">
          <div className="flex items-center gap-2">
            <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#5B35F2] text-[14px] font-medium text-[#5B35F2]">
              {Number(hotel.rating || 7.9).toFixed(1)}
            </div>

            <div className="leading-none">
              <div className="text-[12px] text-[#8D8E9B]">reviews</div>
              <div className="mt-[6px] text-[13px] font-normal text-[#6A6B78]">
                {hotel.reviewCount || 345}
              </div>
            </div>
          </div>

          <button type="button" className="flex flex-col items-center justify-center text-[#5B35F2]">
            <span className="text-[13px] font-normal leading-none">check</span>
            <ChevronDown size={16} strokeWidth={1.8} className="mt-[6px]" />
          </button>
        </div>
      </div>
    </header>
  );
}
