export const APP_NAME = "Hotel for you.";

export const ROUTES = {
  home: "/",
  search: "/search",
  hotelDetails: "/hotel/:hotelId",
  booking: "/booking/:hotelId",
  bookingSuccess: "/booking/success/:bookingId",
  favorites: "/favorites",
  account: "/account",
  signIn: "/auth/sign-in",
  signUp: "/auth/sign-up",
  verifyEmail: "/auth/verify-email",
  forgotPassword: "/auth/forgot-password",
  resetPassword: "/auth/reset-password",
  notFound: "*"
};

export const CURRENCIES = ["USD", "EUR", "UAH", "GBP"];

export const COUNTRIES = [
  "Ukraine",
  "Poland",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "United Kingdom"
];

export const SORT_OPTIONS = [
  { value: "rating_desc", label: "Top rated" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "distance_asc", label: "Closest to center" }
];