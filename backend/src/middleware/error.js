export function notFound(_req, _res, next) {
  const error = new Error("Route not found.");
  error.status = 404;
  error.code = "NOT_FOUND";
  next(error);
}

export function errorHandler(error, _req, res, _next) {
  const isDatabaseAuthError = error.code === "28P01" || error.code === "P1000";
  const isDatabaseConnectionError = error.code === "P1001";
  const status = error.status || (isDatabaseAuthError ? 503 : 500);

  if (status >= 500) {
    console.error(error);
  }

  res.status(status).json({
    code: isDatabaseAuthError
      ? "DATABASE_AUTH_FAILED"
      : isDatabaseConnectionError
        ? "DATABASE_UNAVAILABLE"
        : error.code || "SERVER_ERROR",
    message: isDatabaseAuthError
      ? "Postgres rejected the configured DATABASE_URL credentials."
      : isDatabaseConnectionError
        ? "Postgres is not reachable from the configured DATABASE_URL."
      : error.message || "Unexpected error"
  });
}
