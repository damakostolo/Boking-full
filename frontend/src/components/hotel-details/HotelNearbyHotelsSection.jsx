import { NearbyHotelCard } from "./NearbyHotelCard";

export function HotelNearbyHotelsSection({ hotels = [] }) {
  if (!hotels?.length) return null;

  return (
    <section className="pt-10 pb-14">
      <div className="mx-auto max-w-[1184px] px-4">
        <h2 className="text-center text-[13px] font-medium uppercase tracking-[0.08em] text-[#8B8B97]">
          Hotels nearby
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {hotels.map((hotel) => (
            <NearbyHotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </section>
  );
}