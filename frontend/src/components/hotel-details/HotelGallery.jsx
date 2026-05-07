import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function HotelGallery({ hotel }) {
  const images = useMemo(() => hotel.images || [], [hotel]);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeImage = images[activeIndex] || images[0];

  function prev() {
    setActiveIndex((current) => (current === 0 ? images.length - 1 : current - 1));
  }

  function next() {
    setActiveIndex((current) => (current === images.length - 1 ? 0 : current + 1));
  }

  if (!images.length) {
    return (
      <div className="rounded-[14px] bg-white p-0 shadow-none md:rounded-[28px] md:p-6 md:shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <div className="h-[330px] rounded-[14px] bg-[#ececf2] md:h-[420px] md:rounded-[24px]" />
      </div>
    );
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-[14px] bg-transparent p-0 shadow-none md:rounded-[28px] md:bg-white md:p-3 md:shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <img
          src={activeImage}
          alt={hotel.name}
          className="h-[330px] w-full rounded-[14px] object-cover md:h-[420px] md:rounded-[22px]"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-6 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(255,255,255,0.92)] text-[#6b6c7e] shadow md:flex"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              onClick={next}
              className="absolute right-6 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(255,255,255,0.92)] text-[#6b6c7e] shadow md:flex"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-2 gap-4 md:mt-5 md:grid-cols-3">
          {images.slice(0, 3).map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`overflow-hidden rounded-[14px] border bg-white p-1 shadow-[0_10px_30px_rgba(15,23,42,0.05)] md:rounded-[18px] md:p-1.5 ${
                activeIndex === index
                  ? "border-[#6f3cff]"
                  : "border-transparent"
              }`}
            >
              <img
                src={image}
                alt={`${hotel.name} ${index + 1}`}
                className="h-[110px] w-full rounded-[12px] object-cover md:h-[116px] md:rounded-[14px]"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
