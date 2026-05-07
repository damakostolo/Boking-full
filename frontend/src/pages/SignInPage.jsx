import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AuthCard } from "../components/auth/AuthCard";
import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/InputField";
import { useAuth } from "../hooks/useAuth";
import { validateEmail, validatePassword } from "../utils/validators";

export function SignInPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { signIn } = useAuth();

  const [form, setForm] = useState({
    email: "demo@hotel4you.app",
    password: "DemoPass123!"
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate() {
    const nextErrors = {
      email: validateEmail(form.email),
      password: validatePassword(form.password)
    };

    setErrors(nextErrors);
    return !Object.values(nextErrors).some(Boolean);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      setServerError("");

      await signIn(form);
      navigate(params.get("redirect") || "/account");
    } catch (apiError) {
      setServerError(apiError.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Sign in"
      subtitle="Access bookings, profile, and favorite stays"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField
          label="Email"
          type="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          error={errors.email}
        />
        <InputField
          label="Password"
          type="password"
          value={form.password}
          onChange={(event) => updateField("password", event.target.value)}
          error={errors.password}
        />
        <div className="flex items-center justify-between text-sm">
          <Link className="text-brand-700 hover:underline" to="/auth/forgot-password">
            Forgot password?
          </Link>
          <Link className="text-brand-700 hover:underline" to="/auth/verify-email">
            Verify email
          </Link>
        </div>

        {serverError ? <p className="text-sm text-red-600">{serverError}</p> : null}

        <Button type="submit" className="h-14 w-full" disabled={loading}>
          {loading ? "Signing in..." : "Continue"}
        </Button>
      </form>
    </AuthCard>
  );
}
