import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthCard } from "../components/auth/AuthCard";
import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/InputField";
import { useAuth } from "../hooks/useAuth";
import {
  validateConfirmPassword,
  validateEmail,
  validatePassword,
  validateRequired
} from "../utils/validators";

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const { confirmPasswordReset } = useAuth();

  const [form, setForm] = useState({
    email: "",
    code: "654321",
    newPassword: "",
    confirmPassword: ""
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
      code: validateRequired(form.code, "Code"),
      newPassword: validatePassword(form.newPassword),
      confirmPassword: validateConfirmPassword(form.confirmPassword, form.newPassword)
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

      await confirmPasswordReset({
        email: form.email,
        code: form.code,
        newPassword: form.newPassword
      });

      setSuccess("Password updated. Redirecting to sign in...");
      setTimeout(() => navigate("/auth/sign-in"), 900);
    } catch (apiError) {
      setServerError(apiError.message || "Could not reset password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Set new password"
      subtitle="Use the reset code from your email (mock code: 654321)"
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
          label="Reset code"
          value={form.code}
          onChange={(event) => updateField("code", event.target.value)}
          error={errors.code}
        />
        <InputField
          label="New password"
          type="password"
          value={form.newPassword}
          onChange={(event) => updateField("newPassword", event.target.value)}
          error={errors.newPassword}
        />
        <InputField
          label="Repeat password"
          type="password"
          value={form.confirmPassword}
          onChange={(event) => updateField("confirmPassword", event.target.value)}
          error={errors.confirmPassword}
        />

        {serverError ? <p className="text-sm text-red-600">{serverError}</p> : null}
        {success ? <p className="text-sm text-emerald-700">{success}</p> : null}

        <Button type="submit" className="h-14 w-full" disabled={loading}>
          {loading ? "Updating..." : "Update password"}
        </Button>
      </form>
    </AuthCard>
  );
}
