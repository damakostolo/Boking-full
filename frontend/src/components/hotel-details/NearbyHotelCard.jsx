import { Link } from "react-router-dom";

function StarRow({ count = 4 }) {
  return (
    <div className="flex items-center gap-0.5 text-[#5B35F2]">
      {Array.from({ length: count }).map((_, index) => (
        <span key={index} className="text-[12px] leading-none">
          ★
        </span>
      ))}
    </div>
  );
}

export function NearbyHotelCard({ hotel }) {
  return (
    <Link to={`/hotel/${hotel.id}`} className="block">
      <article className="group">
        <div className="relative overflow-hidden rounded-[16px]">
          <img
            src={hotel.image}
            alt={hotel.name}
            className="h-[184px] w-full rounded-[16px] object-cover transition duration-300 group-hover:scale-[1.02]"
          />

          <button
            type="button"
            className="absolute left-3 top-3 flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[rgba(92,92,104,0.75)] text-white"
            aria-label="Save hotel"
          >
            ★
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                className={`h-[7px] w-[7px] rounded-full ${
                  index === 1 ? "bg-white" : "bg-[rgba(255,255,255,0.55)]"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="pt-2">
          <h3 className="text-[14px] font-normal leading-[1.35] text-[#3E3E48]">
            {hotel.name} | {hotel.city} | {hotel.country}
          </h3>

          <div className="mt-1">
            <StarRow count={hotel.stars || 4} />
          </div>

          <p className="mt-1 text-[14px] leading-[1.3] text-[#8B8B97]">
            the city center : {hotel.distanceToCenter}
          </p>

          <p className="mt-1 text-[14px] font-semibold leading-[1.3] text-[#2F2F39]">
            $ {hotel.price} night
          </p>
        </div>
      </article>
    </Link>
  );
}
