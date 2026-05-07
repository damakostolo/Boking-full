import { httpError } from "../utils/httpError.js";

export function validateBody(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      next(httpError(422, result.error.issues[0]?.message || "Invalid request body.", "VALIDATION_ERROR"));
      return;
    }

    req.body = result.data;
    next();
  };
}
