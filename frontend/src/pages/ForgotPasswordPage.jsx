import { useState } from "react";
import { Link } from "react-router-dom";
import { AuthCard } from "../components/auth/AuthCard";
import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/InputField";
import { useAuth } from "../hooks/useAuth";
import { validateEmail } from "../utils/validators";

export function ForgotPasswordPage() {
  const { requestPasswordReset } = useAuth();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await requestPasswordReset({ email });
      setSuccess("Reset code sent. Mock code: 654321");
    } catch (apiError) {
      setError(apiError.message || "Failed to send reset request");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Reset password"
      subtitle="We will email a reset code to continue"
      social={false}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField
          label="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={error && !success ? error : ""}
        />

        {success ? <p className="text-sm text-emerald-700">{success}</p> : null}

        <Button type="submit" className="h-14 w-full" disabled={loading}>
          {loading ? "Sending..." : "Send reset code"}
        </Button>

        <Link className="block text-center text-sm font-medium text-brand-700 hover:underline" to="/auth/reset-password">
          I already have a code
        </Link>
      </form>
    </AuthCard>
  );
}
