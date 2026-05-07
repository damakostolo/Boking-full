const ACCESS_KEY = "hotel4you_access_token";
const REFRESH_KEY = "hotel4you_refresh_token";

export function getStoredTokens() {
  if (typeof window === "undefined") {
    return { accessToken: "", refreshToken: "" };
  }

  return {
    accessToken: localStorage.getItem(ACCESS_KEY) || "",
    refreshToken: localStorage.getItem(REFRESH_KEY) || ""
  };
}

export function setStoredTokens(accessToken, refreshToken) {
  if (typeof window === "undefined") return;
  if (accessToken) localStorage.setItem(ACCESS_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
}

export function clearStoredTokens() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
}