import { useEffect, useMemo, useState } from "react";
import { MapPin, SlidersHorizontal, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Features } from "../components/homePage/Features";
import { SearchBarLocal } from "../components/searchPage/SearchBarLocal";
import { SearchFiltersSidebar } from "../components/searchPage/SearchFiltersSidebar.jsx";
import { SearchHotelCard } from "../components/searchPage/SearchHotelCard.jsx";
import { EmptyState } from "../components/ui/EmptyState";
import { ErrorState } from "../components/ui/ErrorState";
import { Loader } from "../components/ui/Loader";
import { useAppData } from "../hooks/useAppData";
import { useAuth } from "../hooks/useAuth";
import { SORT_OPTIONS } from "../utils/constants";
import {
  applyHotelFilters,
  buildHotelFilterCounts,
  initialSearchFilters
} from "../utils/searchFilters";
import styles from "./style/SearchPage.module.css";

export function SearchPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { favorites, searchHotels, toggleFavorite } = useAppData();
  const { user } = useAuth();

  const [baseItems, setBaseItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState(initialSearchFilters);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const queryValues = useMemo(() => {
    const params = new URLSearchParams(location.search);

    return {
      destination: params.get("destination") || "",
      checkIn: params.get("checkIn") || "",
      checkOut: params.get("checkOut") || "",
      guests: Number(params.get("guests") || 2),
      rooms: Number(params.get("rooms") || 1)
    };
  }, [location.search]);

  const favoriteIds = useMemo(() => {
    return new Set(favorites.map((item) => item.id || item.hotelId));
  }, [favorites]);

  useEffect(() => {
    async function loadResults() {
      try {
        setLoading(true);
        setError("");

        const result = await searchHotels({
          destination: queryValues.destination,
          checkIn: queryValues.checkIn,
          checkOut: queryValues.checkOut,
          guests: queryValues.guests
        });

        setBaseItems(result.items || []);
      } catch (apiError) {
        setError(apiError.message || "Failed to search hotels");
      } finally {
        setLoading(false);
      }
    }

    loadResults();
  }, [queryValues, searchHotels]);

  const counts = useMemo(() => {
    return buildHotelFilterCounts(baseItems);
  }, [baseItems]);

  const items = useMemo(() => {
    return applyHotelFilters(baseItems, filters);
  }, [baseItems, filters]);

  function handleSearch(form) {
    const query = new URLSearchParams({
      destination: form.destination || "",
      checkIn: form.checkIn || "",
      checkOut: form.checkOut || "",
      guests: String(form.guests || 2),
      rooms: String(form.rooms || 1)
    });

    setIsMobileFiltersOpen(false);
    navigate(`/search?${query.toString()}`);
  }

  async function handleToggleFavorite(hotelId) {
    try {
      await toggleFavorite(hotelId);
    } catch {
      navigate("/auth/sign-in");
    }
  }

  function toggleMultiValue(key, value) {
    setFilters((prev) => {
      const hasValue = prev[key].includes(value);

      return {
        ...prev,
        [key]: hasValue
          ? prev[key].filter((item) => item !== value)
          : [...prev[key], value]
      };
    });
  }

  function resetFilters() {
    setFilters(initialSearchFilters);
  }

  const filtersSidebar = (
    <SearchFiltersSidebar
      filters={filters}
      counts={counts}
      attractionQuery={filters.attractionQuery}
      onAttractionQueryChange={(value) =>
        setFilters((prev) => ({ ...prev, attractionQuery: value }))
      }
      onPriceChange={(value) =>
        setFilters((prev) => ({ ...prev, price: value }))
      }
      onRatingChange={(value) =>
        setFilters((prev) => ({
          ...prev,
          rating: prev.rating === value ? null : value
        }))
      }
      onToggleMultiValue={toggleMultiValue}
      onReset={resetFilters}
    />
  );

  return (
    <section className="pb-0">
      <div className={styles.hero}>
        <img
          src="/assets/images/header-bg.png"
          className={styles.heroImage}
          alt="Search page background"
        />

        <div className={styles.searchWrapper}>
          <SearchBarLocal onSearch={handleSearch} defaultValues={queryValues} />
        </div>
      </div>

      <div className="mt-16">
        <Features />
      </div>

      <section className="container-shell py-8">
        <div className={styles.mobileToolbar}>
          <button
            type="button"
            className={styles.mobileToolbarButton}
            onClick={() => setIsMobileFiltersOpen(true)}
            aria-label="Open filters"
          >
            <span>Filter</span>
            <SlidersHorizontal size={18} />
          </button>

          <button
            type="button"
            className={`${styles.mobileToolbarButton} ${styles.mobileToolbarAccent}`}
            aria-label="See the map"
          >
            <span>See the map</span>
            <MapPin size={18} />
          </button>
        </div>

        <div className={styles.resultsLayout}>
          <div className={styles.filtersSidebar}>{filtersSidebar}</div>

          <div className={styles.resultsColumn}>
            <div className={styles.resultsHeader}>
              <div>
                <h1 className="text-2xl font-bold text-ink-900">Available stays</h1>
                <p className="mt-1 text-sm text-ink-600">{items.length} result(s)</p>
              </div>

              <label className={styles.sortControl}>
                <span className="sr-only">Sort by</span>
                <select
                  className="input-shell min-w-[220px]"
                  value={filters.sortBy}
                  onChange={(event) =>
                    setFilters((prev) => ({ ...prev, sortBy: event.target.value }))
                  }
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {loading ? <Loader label="Searching stays" /> : null}
            {error ? <ErrorState message={error} /> : null}

            {!loading && !error ? (
              items.length ? (
                <div className="mx-auto flex max-w-[880px] flex-col gap-6">
                  {items.map((hotel) => (
                    <SearchHotelCard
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
                  title="No matching stays"
                  message="Adjust filters or search another destination."
                />
              )
            ) : null}
          </div>
        </div>
      </section>

      {isMobileFiltersOpen ? (
        <div
          className={styles.mobileFiltersOverlay}
          onClick={() => setIsMobileFiltersOpen(false)}
        >
          <div
            className={styles.mobileFiltersPanel}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.mobileFiltersHeader}>
              <h2 className={styles.mobileFiltersTitle}>Filters</h2>
              <button
                type="button"
                className={styles.mobileFiltersClose}
                onClick={() => setIsMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.mobileFiltersBody}>{filtersSidebar}</div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
