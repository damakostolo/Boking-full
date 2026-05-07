export function httpError(status, message, code = "HTTP_ERROR") {
  const error = new Error(message);
  error.status = status;
  error.code = code;
  return error;
}
