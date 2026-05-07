import bedIcon from "../../../public/assets/icons/bed.svg";
import guestsIcon from "../../../public/assets/icons/guests.svg";
import wifiIcon from "../../../public/assets/icons/internet.svg";
import bathIcon from "../../../public/assets/icons/bath.svg";
import poolIcon from "../../../public/assets/icons/pool.svg";

export function RoomOptionCard({ room, selected = false, onSelect }) {
  return (
    <div className="flex w-full flex-col gap-4 rounded-[16px] border border-[#ECECF2] bg-white p-3 shadow-[0_10px_30px_rgba(15,23,42,0.04)] md:flex-row md:gap-6 md:rounded-[20px] md:p-4">
      <img
        src={room.image}
        alt={room.name}
        className="h-[180px] w-full rounded-[14px] object-cover md:h-[232px] md:w-[320px]"
      />

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="text-[16px] font-semibold text-[#2F2F39] md:text-[18px]">{room.name}</h3>

          <div className="mt-4 space-y-2 text-[13px] text-[#8B8B97] md:text-[14px]">
            <div className="flex items-center gap-2">
              <img src={bedIcon} className="h-4 w-4" alt="" />
              <span>Bed:</span>
              <span className="text-[#6F6F7B]">{room.beds || room.bed || "queen-sized bed 1 | double bed 1"}</span>
            </div>

            <div className="flex items-center gap-2">
              <img src={guestsIcon} className="h-4 w-4" alt="" />
              <span>Guests:</span>
              <span className="text-[#6F6F7B]">{room.guests || "maximum 3"}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-[13px] text-[#8B8B97] md:gap-6 md:text-[14px]">
            <div className="flex items-center gap-2">
              <img src={wifiIcon} className="h-4 w-4" alt="" />
              free wi-fi
            </div>

            <div className="flex items-center gap-2">
              <img src={bathIcon} className="h-4 w-4" alt="" />
              bath
            </div>

            {(room.hasPool || room.image) && (
              <div className="flex items-center gap-2">
                <img src={poolIcon} className="h-4 w-4" alt="" />
                private pool
              </div>
            )}
          </div>

          <div className={`${room.freeCancellation ? "flex" : "hidden"} mt-3 items-center gap-2 text-[13px] text-[#5B35F2] md:text-[14px]`}>
            <span className="text-[16px]">✓</span>
            FREE cancellation
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center gap-3 md:items-end">
          <div className="text-[22px] font-semibold text-[#5B35F2] md:text-[20px]">{room.price}$</div>

          <div className="flex w-full items-center gap-3 md:w-auto md:flex-col md:items-end">
            <button
              type="button"
              className="flex h-[36px] flex-1 items-center justify-center rounded-full border border-[#581ADB] text-[13px] font-medium text-[#581ADB] md:h-[36px] md:w-[112px] md:flex-none"
            >
              +INFO
            </button>

            <button
              type="button"
              onClick={() => onSelect(room)}
              aria-pressed={selected}
              className="flex h-[40px] flex-1 items-center justify-center rounded-full bg-[#581ADB] text-[14px] font-medium text-white shadow-[0_10px_20px_rgba(88,26,219,0.35)] hover:opacity-90 md:w-[112px] md:flex-none"
            >
              CHOOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
