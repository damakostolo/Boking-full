import { useMemo } from "react";
import { HotelHeroHeader } from "./HotelHeroHeader";
import { HotelGallery } from "./HotelGallery";
import { HotelBookingCard } from "./HotelBookingCard";

export function HotelHeroSection({
  hotel,
  reviews,
  isFavorite,
  selectedRoom,
  onSelectRoom,
  onToggleFavorite,
}) {
  const previewReview = reviews?.[0] || null;

  const scoreItems = useMemo(() => {
    const base = hotel?.rating || 0;

    return [
      { label: "Facilities", value: Math.min(10, base + 0.3) },
      { label: "Staff", value: Math.max(0, base - 1.2) },
      { label: "Cleanliness", value: Math.min(10, base - 0.4) },
      { label: "Comfort", value: Math.min(10, base - 0.1) },
      { label: "Location", value: Math.min(10, base - 0.3) },
      { label: "Value for money", value: Math.min(10, base + 0.1) },
    ];
  }, [hotel]);

  return (
    <section className="container-shell pt-6 pb-10">
      <HotelHeroHeader
        hotel={hotel}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />

      <div className="mt-8 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <HotelGallery hotel={hotel} />
        <HotelBookingCard
          hotel={hotel}
          selectedRoom={selectedRoom}
          onSelectRoom={onSelectRoom}
          review={previewReview}
        />
      </div>
    </section>
  );
}
