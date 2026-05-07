const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value) {
  if (!value) return "Email is required";
  if (!emailPattern.test(value)) return "Enter a valid email";
  return "";
}

export function validatePassword(value) {
  if (!value) return "Password is required";
  if (value.length < 8) return "Minimum 8 characters";
  return "";
}

export function validateConfirmPassword(value, password) {
  if (!value) return "Repeat password";
  if (value !== password) return "Passwords do not match";
  return "";
}

export function validateRequired(value, label = "Field") {
  if (!String(value || "").trim()) return `${label} is required`;
  return "";
}

export function validateFutureDateRange(checkIn, checkOut) {
  if (!checkIn || !checkOut) return "Select check-in and check-out";

  const inDate = new Date(checkIn);
  const outDate = new Date(checkOut);

  if (Number.isNaN(inDate.getTime()) || Number.isNaN(outDate.getTime())) {
    return "Dates are invalid";
  }

  if (outDate <= inDate) {
    return "Check-out must be after check-in";
  }

  return "";
}