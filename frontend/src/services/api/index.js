import { apiRequest } from "./client";

export const authApi = {
  signUp: (payload) => apiRequest("auth.signUp", { body: payload }),
  verifyEmail: (payload) => apiRequest("auth.verifyEmail", { body: payload }),
  signIn: (payload) => apiRequest("auth.signIn", { body: payload }),
  signOut: () => apiRequest("auth.signOut"),
  refreshToken: () => apiRequest("auth.refreshToken"),
  sessionCheck: () => apiRequest("auth.sessionCheck"),
  getCurrentUser: () => apiRequest("auth.getCurrentUser"),
  updateProfile: (payload) => apiRequest("auth.updateProfile", { body: payload }),
  requestPasswordReset: (payload) => apiRequest("auth.requestPasswordReset", { body: payload }),
  confirmPasswordReset: (payload) => apiRequest("auth.confirmPasswordReset", { body: payload })
};

export const hotelApi = {
  search: (query) => apiRequest("hotels.search", { query }),
  getById: (hotelId) => apiRequest("hotels.getById", { params: { hotelId } }),
  getReviews: (hotelId, query) => apiRequest("hotels.getReviews", { params: { hotelId }, query })
};

export const bookingApi = {
  create: (payload) => apiRequest("bookings.create", { body: payload }),
  getMine: (query) => apiRequest("bookings.getMine", { query }),
  cancel: (bookingId, payload) =>
    apiRequest("bookings.cancel", {
      params: { bookingId },
      body: payload
    })
};

export const favoritesApi = {
  getMine: async () => {
    const result = await apiRequest("favorites.getMine");
    const favorites = result.items || [];

    if (!favorites.length || typeof favorites[0] === "object") {
      return { items: favorites };
    }

    const hotels = await Promise.all(
      favorites.map((hotelId) =>
        hotelApi.getById(hotelId).catch(() => null)
      )
    );

    return { items: hotels.filter(Boolean) };
  },
  add: (hotelId) => apiRequest("favorites.add", { params: { hotelId } }),
  remove: (hotelId) => apiRequest("favorites.remove", { params: { hotelId } })
};

export const reviewsApi = {
  create: (payload) => apiRequest("reviews.create", { body: payload }),
  getMine: () => apiRequest("reviews.getMine")
};
