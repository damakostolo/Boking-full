import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthCard } from "../components/auth/AuthCard";
import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/InputField";
import { useAuth } from "../hooks/useAuth";
import {
  validateConfirmPassword,
  validateEmail,
  validatePassword
} from "../utils/validators";

export function SignUpPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    acceptPrivacy: false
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
      password: validatePassword(form.password),
      confirmPassword: validateConfirmPassword(form.confirmPassword, form.password),
      acceptPrivacy: form.acceptPrivacy ? "" : "Accept privacy policy to continue"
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

      await signUp({
        fullName: form.email.split("@")[0] || "User",
        email: form.email,
        password: form.password,
        acceptPrivacy: form.acceptPrivacy
      });

      navigate(`/auth/verify-email?email=${encodeURIComponent(form.email)}`);
    } catch (apiError) {
      setServerError(apiError.message || "Failed to register");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Register"
      subtitle="We will send you an email to confirm your email address"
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
          helper={`${form.password.length}/50`}
        />
        <InputField
          label="Repeat password"
          type="password"
          value={form.confirmPassword}
          onChange={(event) => updateField("confirmPassword", event.target.value)}
          error={errors.confirmPassword}
          helper={`${form.confirmPassword.length}/50`}
        />

        <label className="flex items-start gap-2 text-sm text-ink-700">
          <input
            type="checkbox"
            checked={form.acceptPrivacy}
            onChange={(event) => updateField("acceptPrivacy", event.target.checked)}
            className="mt-0.5"
          />
          <span>*Get acquainted with our Privacy policy</span>
        </label>
        {errors.acceptPrivacy ? <p className="text-sm text-red-600">{errors.acceptPrivacy}</p> : null}

        {serverError ? <p className="text-sm text-red-600">{serverError}</p> : null}

        <Button type="submit" className="h-14 w-full" disabled={loading}>
          {loading ? "Creating account..." : "Contunie"}
        </Button>
      </form>
    </AuthCard>
  );
}
