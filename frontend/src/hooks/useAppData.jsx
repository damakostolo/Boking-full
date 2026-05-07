import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { bookingApi, favoritesApi, hotelApi, reviewsApi } from "../services/api";
import { useAuth } from "./useAuth";

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const { isAuthenticated } = useAuth();

  const [favorites, setFavorites] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [myReviews, setMyReviews] = useState([]);

  useEffect(() => {
    async function loadProtectedData() {
      if (!isAuthenticated) {
        setFavorites([]);
        setBookings([]);
        setMyReviews([]);
        return;
      }

      const [favoritesResult, bookingsResult, reviewsResult] = await Promise.all([
        favoritesApi.getMine(),
        bookingApi.getMine(),
        reviewsApi.getMine()
      ]);

      setFavorites(favoritesResult.items || []);
      setBookings(bookingsResult.items || []);
      setMyReviews(reviewsResult.items || []);
    }

    loadProtectedData().catch(() => {
      setFavorites([]);
      setBookings([]);
      setMyReviews([]);
    });
  }, [isAuthenticated]);

  const value = useMemo(() => {
    const refreshFavorites = async () => {
      const result = await favoritesApi.getMine();
      setFavorites(result.items || []);
      return result.items || [];
    };

    return {
      favorites,
      bookings,
      myReviews,
      async searchHotels(filters) {
        return hotelApi.search(filters);
      },
      async getHotel(hotelId) {
        return hotelApi.getById(hotelId);
      },
      async getHotelReviews(hotelId) {
        return hotelApi.getReviews(hotelId);
      },
      refreshFavorites,
      async toggleFavorite(hotelId) {
        const isFavorite = favorites.some((item) => item.id === hotelId || item.hotelId === hotelId);

        if (isFavorite) {
          await favoritesApi.remove(hotelId);
        } else {
          await favoritesApi.add(hotelId);
        }

        return refreshFavorites();
      },
      async createBooking(payload) {
        const booking = await bookingApi.create(payload);
        const bookingsResult = await bookingApi.getMine();
        setBookings(bookingsResult.items || []);
        return booking;
      },
      async cancelBooking(bookingId) {
        await bookingApi.cancel(bookingId);
        const bookingsResult = await bookingApi.getMine();
        setBookings(bookingsResult.items || []);
      },
      async createReview(payload) {
        await reviewsApi.create(payload);
        const reviewsResult = await reviewsApi.getMine();
        setMyReviews(reviewsResult.items || []);
      }
    };
  }, [bookings, favorites, myReviews]);

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppDataContext);

  if (!context) {
    throw new Error("useAppData must be used inside AppDataProvider");
  }

  return context;
}