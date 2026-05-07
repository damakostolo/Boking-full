import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HotelCard } from "../components/hotel/HotelCard";
import { ReviewCard } from "../components/hotel/ReviewCard";

import { EmptyState } from "../components/ui/EmptyState";
import { ErrorState } from "../components/ui/ErrorState";
import { Loader } from "../components/ui/Loader";
import { useAppData } from "../hooks/useAppData";
import { useAuth } from "../hooks/useAuth";
import { SearchBar } from "../components/homePage/SearchBar";
import { Features } from "../components/homePage/Features";
import { SafeWithYou } from "../components/homePage/SafeWithYou";

import { BeOurRegular } from "../components/homePage/BeOurRegular";
import styles from "./style/HomePage.module.css";
import { RegisterButton } from "../components/homePage/RegisterButton";

export function HomePage() {
  const navigate = useNavigate();
  const { favorites, searchHotels, getHotelReviews, toggleFavorite } = useAppData();
  const { user } = useAuth();

  const [hotels, setHotels] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const favoriteIds = useMemo(() => {
    return new Set(favorites.map((item) => item.id || item.hotelId));
  }, [favorites]);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError("");

        const result = await searchHotels({ sortBy: "rating_desc" });
        const topHotels = (result.items || []).slice(0, 8);
        setHotels(topHotels);

        const reviewTargets = topHotels.slice(0, 3);
        const reviewResults = await Promise.all(
          reviewTargets.map((hotel) =>
            getHotelReviews(hotel.id)
              .then((response) => ({
                items: (response.items || []).map((item) => ({
                  ...item,
                  hotelName: hotel.name
                }))
              }))
              .catch(() => ({ items: [] }))
          )
        );

        setReviews(reviewResults.flatMap((item) => item.items || []).slice(0, 3));
      } catch (apiError) {
        setError(apiError.message || "Failed to load homepage data");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [searchHotels, getHotelReviews]);

  async function handleToggleFavorite(hotelId) {
    try {
      await toggleFavorite(hotelId);
    } catch {
      navigate("/auth/sign-in");
    }
  }

  function handleSearch(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const query = new URLSearchParams({
      destination: String(form.get("destination") || "")
    });

    navigate(`/search?${query.toString()}`);
  }

  return (
    <div className="pb-0">
      
      <section className={styles.hero}>
        <img
          src="/assets/images/header-bg.png"
          className={styles.heroImage}
          alt="bb"
        />

        <div className={styles.searchWrapper}>
          <SearchBar />
        </div>
    </section>

    <Features />

      <section className="container-shell mt-16">
        {loading ? <Loader label="Loading hotels" /> : null}
        {error ? <ErrorState message={error} /> : null}

        {!loading && !error ? (
          hotels.length ? (
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
              {hotels.map((hotel) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                  currency={user?.preferredCurrency || "USD"}
                  isFavorite={favoriteIds.has(hotel.id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No hotels found"
              message="Try changing destination or filters"
              actionLabel="Open search"
              onAction={() => navigate("/search")}
            />
          )
        ) : null}
      </section>

      <section className="container-shell mt-16">
        <h2 className="text-center text-[20px] font-semibold lowercase text-[#111a24]">reviews</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {reviews.length ? reviews.map((review) => <ReviewCard key={review.id} review={review} />) : null}
        </div>
      </section>

      <SafeWithYou />

      <BeOurRegular />

      <div className="flex justify-center mt-16">
        <RegisterButton />
      </div>
     
      <section className="mt-40" />
        

    </div>
  );
}
