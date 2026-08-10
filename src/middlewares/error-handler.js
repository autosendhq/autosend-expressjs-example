import { sendJson } from "../utils/http.js";

// Centralized error handler — every error in the request lifecycle (body parsing,
// controller/service failures) is funneled through here by Express.
//
// The four-argument signature is what marks this as an error handler to Express;
// dropping `next` would silently turn it into ordinary middleware.
function errorHandler(err, _req, res, next) {
  if (process.env.NODE_ENV !== "test") {
    console.error(err);
  }

  // Once the response has started, Express's default handler must finish it —
  // writing a second set of headers here would throw.
  if (res.headersSent) return next(err);

  // express.json() reports its own failures on `status` (400 for invalid JSON,
  // 413 for a payload over the limit); app-level errors use `statusCode`.
  const statusCode = err.statusCode || err.status || 500;
  sendJson(res, statusCode, {
    success: false,
    error: { message: err.message || "Internal server error" },
    statusCode,
  });
}

export default errorHandler;
