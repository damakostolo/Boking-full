import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./hooks/useAuth";
import { AppDataProvider } from "./hooks/useAppData";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";
import { AuthLayout } from "./layouts/AuthLayout";
import { MainLayout } from "./layouts/MainLayout";
import { AccountPage } from "./pages/AccountPage";
import { BookingPage } from "./pages/BookingPage";
import { BookingSuccessPage } from "./pages/BookingSuccessPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { HomePage } from "./pages/HomePage";
import { HotelDetailsPage } from "./pages/HotelDetailsPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { SearchPage } from "./pages/SearchPage";
import { SignInPage } from "./pages/SignInPage";
import { SignUpPage } from "./pages/SignUpPage";
import { VerifyEmailPage } from "./pages/VerifyEmailPage";
import { AccountLayoutPage } from "./pages/account/AccountLayoutPage";
import { NewslettersPage } from "./pages/account/NewslettersPage";
import { PaymentMethodPage } from "./pages/account/PaymentMethodPage";
import { SecurityPage } from "./pages/account/SecurityPage";
import { TravelInformationPage } from "./pages/account/TravelInformationPage";

function AppRoutes() {
  const { loading } = useAuth();

  if (loading) {
    return <div className="p-8 text-center text-sm text-ink-600">Loading application...</div>;
  }

  return (
    <Routes>
      <Route path="/booking/:hotelId" element={<BookingPage />} />
      <Route path="/booking/success/:bookingId" element={<BookingSuccessPage />} />

      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/hotel/:hotelId" element={<HotelDetailsPage />} />
        <Route path="/hotels/:hotelId" element={<HotelDetailsPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/account" element={<AccountLayoutPage />}>
          <Route index element={<AccountPage />} />
          <Route path="payment-method" element={<PaymentMethodPage />} />
          <Route path="travel-information" element={<TravelInformationPage />} />
          <Route path="newsletters" element={<NewslettersPage />} />
          <Route path="security" element={<SecurityPage />} />
        </Route>
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/auth/sign-in" element={<SignInPage />} />
        <Route path="/auth/sign-up" element={<SignUpPage />} />
        <Route path="/auth/verify-email" element={<VerifyEmailPage />} />
        <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
      </Route>

      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
        <ErrorBoundary>
          <AppRoutes />
        </ErrorBoundary>
      </AppDataProvider>
    </AuthProvider>
  );
}
