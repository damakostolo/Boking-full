import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { HotelCard } from "../components/hotel/HotelCard";
import { EmptyState } from "../components/ui/EmptyState";
import { useAppData } from "../hooks/useAppData";
import { useAuth } from "../hooks/useAuth";

export function FavoritesPage() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { favorites, toggleFavorite } = useAppData();

  const favoriteIds = useMemo(() => {
    return new Set(favorites.map((item) => item.id || item.hotelId));
  }, [favorites]);

  async function handleToggleFavorite(hotelId) {
    try {
      await toggleFavorite(hotelId);
    } catch {
      navigate("/auth/sign-in");
    }
  }

  if (!isAuthenticated) {
    return (
      <section className="container-shell py-10">
        <EmptyState
          title="Sign in to view favorites"
          message="Your saved hotels will appear here."
          actionLabel="Go to sign in"
          onAction={() => navigate("/auth/sign-in")}
        />
      </section>
    );
  }

  return (
    <section className="container-shell py-8">
      <h1 className="text-3xl font-bold text-ink-900">Favorite stays</h1>
      <p className="mt-1 text-sm text-ink-600">Hotels you saved for future trips.</p>

      {favorites.length ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {favorites.map((hotel) => (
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
        <div className="mt-6">
          <EmptyState
            title="No favorites yet"
            message="Browse hotels and tap the star to save them."
            actionLabel="Find hotels"
            onAction={() => navigate("/search")}
          />
        </div>
      )}
    </section>
  );
}