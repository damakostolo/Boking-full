import { clearStoredTokens, getStoredTokens, setStoredTokens } from "../../utils/storage";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const operationConfig = {
  "auth.signUp": { method: "POST", endpoint: "/auth/sign-up" },
  "auth.verifyEmail": { method: "POST", endpoint: "/auth/verify-email" },
  "auth.signIn": { method: "POST", endpoint: "/auth/sign-in" },
  "auth.signOut": { method: "POST", endpoint: "/auth/sign-out" },
  "auth.refreshToken": { method: "POST", endpoint: "/auth/refresh-token" },
  "auth.sessionCheck": { method: "GET", endpoint: "/auth/session" },
  "auth.getCurrentUser": { method: "GET", endpoint: "/users/me" },
  "auth.updateProfile": { method: "PATCH", endpoint: "/users/me" },
  "auth.requestPasswordReset": { method: "POST", endpoint: "/auth/reset-password/request" },
  "auth.confirmPasswordReset": { method: "POST", endpoint: "/auth/reset-password/confirm" },
  "hotels.search": { method: "GET", endpoint: "/hotels" },
  "hotels.getById": { method: "GET", endpoint: "/hotels/:hotelId" },
  "hotels.getReviews": { method: "GET", endpoint: "/hotels/:hotelId/reviews" },
  "bookings.create": { method: "POST", endpoint: "/bookings" },
  "bookings.getMine": { method: "GET", endpoint: "/bookings/me" },
  "bookings.cancel": { method: "PATCH", endpoint: "/bookings/:bookingId/cancel" },
  "favorites.getMine": { method: "GET", endpoint: "/users/me/favorites" },
  "favorites.add": { method: "POST", endpoint: "/users/me/favorites/:hotelId" },
  "favorites.remove": { method: "DELETE", endpoint: "/users/me/favorites/:hotelId" },
  "reviews.create": { method: "POST", endpoint: "/reviews" },
  "reviews.getMine": { method: "GET", endpoint: "/reviews/me" }
};

function serializeQuery(query = {}) {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    params.append(key, String(value));
  });

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
}

function resolveEndpoint(endpoint, params = {}) {
  return endpoint.replace(/:([a-zA-Z0-9_]+)/g, (_, key) => {
    const value = params[key];
    if (value === undefined || value === null || value === "") {
      throw new Error(`Missing path param: ${key}`);
    }

    return encodeURIComponent(String(value));
  });
}

function createHeaders(customHeaders = {}) {
  const { accessToken } = getStoredTokens();

  return {
    "Content-Type": "application/json",
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    ...customHeaders
  };
}

function normalizeError(error) {
  return {
    status: error?.status || 500,
    code: error?.code || "UNKNOWN_ERROR",
    message: error?.message || "Unexpected error"
  };
}

function maybeStoreTokens(operationId, response) {
  if (operationId === "auth.signIn" || operationId === "auth.refreshToken") {
    if (response?.accessToken && response?.refreshToken) {
      setStoredTokens(response.accessToken, response.refreshToken);
    }
  }

  if (operationId === "auth.signOut") {
    clearStoredTokens();
  }
}

function normalizePayload(operationId, payload) {
  if (operationId === "hotels.search" && Array.isArray(payload)) {
    return { items: payload, total: payload.length, page: 1, pageSize: payload.length };
  }

  if (operationId === "hotels.getReviews" && Array.isArray(payload)) {
    return { items: payload, total: payload.length };
  }

  if (operationId === "bookings.getMine" && Array.isArray(payload)) {
    return { items: payload };
  }

  if (operationId === "favorites.getMine" && Array.isArray(payload)) {
    return { items: payload };
  }

  return payload ?? {};
}

async function parseResponse(response) {
  if (response.status === 204) {
    return {};
  }

  const text = await response.text();
  if (!text) {
    return {};
  }

  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

async function requestRefreshToken() {
  const { refreshToken } = getStoredTokens();
  if (!refreshToken) {
    return false;
  }

  const response = await fetch(`${BASE_URL}/auth/refresh-token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken })
  });

  if (!response.ok) {
    clearStoredTokens();
    return false;
  }

  const payload = await parseResponse(response);
  if (!payload?.accessToken || !payload?.refreshToken) {
    clearStoredTokens();
    return false;
  }

  setStoredTokens(payload.accessToken, payload.refreshToken);
  return true;
}

async function sendRequest(operationId, options = {}) {
  const config = operationConfig[operationId];
  if (!config) {
    throw normalizeError({
      status: 404,
      code: "CONTRACT_NOT_FOUND",
      message: `No API configuration for operation ${operationId}`
    });
  }

  const params = options.params || {};
  const query = options.query || {};
  const body = operationId === "auth.refreshToken"
    ? { refreshToken: getStoredTokens().refreshToken }
    : options.body || {};

  const url = `${BASE_URL}${resolveEndpoint(config.endpoint, params)}${serializeQuery(query)}`;
  const response = await fetch(url, {
    method: config.method,
    headers: createHeaders(options.headers),
    body: config.method === "GET" || config.method === "DELETE" ? undefined : JSON.stringify(body)
  });

  const payload = await parseResponse(response);
  if (!response.ok) {
    throw {
      status: response.status,
      code: payload?.code || "HTTP_ERROR",
      message: payload?.message || "Request failed"
    };
  }

  return normalizePayload(operationId, payload);
}

/**
 * @template T
 * @param {string} operationId
 * @param {{ body?: object, query?: object, params?: object, headers?: object }} options
 * @returns {Promise<T>}
 */
export async function apiRequest(operationId, options = {}) {
  try {
    try {
      const response = await sendRequest(operationId, options);
      maybeStoreTokens(operationId, response);
      return response;
    } catch (error) {
      if (error.status === 401 && operationId !== "auth.refreshToken") {
        const refreshed = await requestRefreshToken();
        if (refreshed) {
          const retryResponse = await sendRequest(operationId, options);
          maybeStoreTokens(operationId, retryResponse);
          return retryResponse;
        }
      }

      throw error;
    }
  } catch (error) {
    throw normalizeError(error);
  }
}
