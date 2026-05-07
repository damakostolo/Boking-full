import { Outlet, useNavigate } from "react-router-dom";
import { AccountTabs } from "../../components/account/AccountTabs";
import { EmptyState } from "../../components/ui/EmptyState";
import { useAuth } from "../../hooks/useAuth";

export function AccountLayoutPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <section className="container-shell py-10">
        <EmptyState
          title="Sign in to access your account"
          message="Manage bookings, profile settings, and reviews in one place."
          actionLabel="Go to sign in"
          onAction={() => navigate("/auth/sign-in")}
        />
      </section>
    );
  }

  return (
    <section className="container-shell py-8">
      <AccountTabs />
      <div className="mt-8">
        <Outlet />
      </div>
    </section>
  );
}
