import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AuthCard } from "../components/auth/AuthCard";
import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/InputField";
import { useAuth } from "../hooks/useAuth";
import { validateEmail, validateRequired } from "../utils/validators";

export function VerifyEmailPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { verifyEmail } = useAuth();

  const [form, setForm] = useState({
    email: params.get("email") || "",
    code: "123456"
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate() {
    const nextErrors = {
      email: validateEmail(form.email),
      code: validateRequired(form.code, "Code")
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
      setSuccess("");

      await verifyEmail(form);
      setSuccess("Email verified. You can sign in now.");
      setTimeout(() => navigate("/auth/sign-in"), 900);
    } catch (apiError) {
      setServerError(apiError.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Verify email"
      subtitle="Enter the 6-digit code sent to your inbox (mock code: 123456)"
      social={false}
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
          label="Verification code"
          value={form.code}
          onChange={(event) => updateField("code", event.target.value)}
          error={errors.code}
        />

        {serverError ? <p className="text-sm text-red-600">{serverError}</p> : null}
        {success ? <p className="text-sm text-emerald-700">{success}</p> : null}

        <Button type="submit" className="h-14 w-full" disabled={loading}>
          {loading ? "Verifying..." : "Verify"}
        </Button>
      </form>
    </AuthCard>
  );
}
