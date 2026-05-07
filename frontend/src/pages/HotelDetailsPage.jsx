import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ErrorState } from "../components/ui/ErrorState";
import { Loader } from "../components/ui/Loader";
import { useAppData } from "../hooks/useAppData";
import { HotelHeroSection } from "../components/hotel-details/HotelHeroSection";
import { HotelFacilitiesSection } from "../components/hotel-details/HotelFacilitiesSection";
import { HotelScoreRow } from "../components/hotel-details/HotelScoreRow";
import { HotelImportantInfoSection } from "../components/hotel-details/HotelImportantInfoSection";
import { RoomOptionCard } from "../components/hotel-details/RoomOptionCard";
import { HotelNearbySection } from "../components/hotel-details/HotelNearbySection";
import { HotelMapSection } from "../components/hotel-details/HotelMapSection";
import { HotelCommentsSection } from "../components/hotel-details/HotelCommentsSection";
import { HotelFaqSection } from "../components/hotel-details/HotelFaqSection";
import { HotelNearbyHotelsSection } from "../components/hotel-details/HotelNearbyHotelsSection";

export function HotelDetailsPage() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const { favorites, getHotel, getHotelReviews, toggleFavorite } = useAppData();

  const [hotel, setHotel] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isFavorite = useMemo(() => {
    return favorites.some((item) => String(item.id || item.hotelId) === String(hotelId));
  }, [favorites, hotelId]);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError("");

        const [hotelResult, reviewResult] = await Promise.all([
          getHotel(hotelId),
          getHotelReviews(hotelId),
        ]);

        setHotel(hotelResult);
        setReviews(reviewResult.items || []);
        setSelectedRoom(hotelResult?.rooms?.[0] || null);
      } catch (apiError) {
        setError(apiError.message || "Failed to load hotel details");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [getHotel, getHotelReviews, hotelId]);

  async function handleToggleFavorite() {
    try {
      await toggleFavorite(hotelId);
    } catch {
      navigate("/auth/sign-in");
    }
  }

  if (loading) {
    return (
      <section className="container-shell py-8">
        <Loader label="Loading hotel details" />
      </section>
    );
  }

  if (error || !hotel) {
    return (
      <section className="container-shell py-8">
        <ErrorState
          message={error || "Hotel not found"}
          onRetry={() => navigate("/search")}
        />
      </section>
    );
  }

  return (
    <div className="bg-[#ffffff]">
      <HotelHeroSection
        hotel={hotel}
        reviews={reviews}
        isFavorite={isFavorite}
        selectedRoom={selectedRoom}
        onSelectRoom={setSelectedRoom}
        onToggleFavorite={handleToggleFavorite}
      />

      

      {/* Scores / guest reviews row */}
      <HotelScoreRow items={(hotel?.scoreItems) || []} />

      {/* Facilities */}
      <HotelFacilitiesSection facilities={hotel.facilities || []} />

      {/* Important info */}
      <HotelImportantInfoSection items={hotel.importantInfo || undefined} />

      {/* Book: list of room options */}
      {hotel.rooms?.length ? (
        <section className="pt-8 pb-10">
          <div className="mx-auto max-w-[1184px] px-4">
            <h2 className="text-center text-[14px] font-medium uppercase tracking-[0.06em] text-[#8B8B97]">
              Book
            </h2>

            <div className="mt-6 space-y-6">
              {hotel.rooms.map((room) => (
                <RoomOptionCard
                  key={room.id || room.name}
                  room={{ ...room, image: room.image || hotel.images?.[0] }}
                  selected={selectedRoom?.id === room.id}
                  onSelect={setSelectedRoom}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* What's nearby lists */}
      <HotelNearbySection nearby={hotel.nearby || hotel.nearbyLists} />

      {/* Map */}
      <HotelMapSection address={hotel.address} />

      {/* Comments / Reviews   comments={reviews}*/}
      <HotelCommentsSection />

      {/* FAQs */}
      <div className="hidden md:block">
        <HotelFaqSection faqs={hotel.faqs} />
      </div>

      {/* Nearby hotels carousel/grid */}
      <div className="hidden md:block">
        <HotelNearbyHotelsSection hotels={hotel?.nearbyHotels} />
      </div>

    </div>
  );
}
