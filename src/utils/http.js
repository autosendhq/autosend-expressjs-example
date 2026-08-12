function sendJson(res, status, data) {
  res.status(status).json(data);
}

// Sends an SDK/REST result ({ success, data, error, statusCode }) as the HTTP response,
// using the result's own statusCode when present.
function sendResult(res, result) {
   const statusCode = result?.statusCode || (result?.success === false ? 500 : 200);

  if (typeof result?.error === "string") {
    const error = { message: result.error };
    return sendJson(res, statusCode, { ...result, error, statusCode });
  }

  sendJson(res, statusCode, result);
}

// Builds a "?a=1&b=2" query string from a req.query object, skipping
// undefined/empty values. Returns "" when there's nothing to append.
//
// A key repeated in the query string arrives as an array from Express, and
// every value is appended, so repeated filters survive the hop upstream instead
// of being collapsed to the last one.
function toQueryString(query = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") {
      if (Array.isArray(value)) {
        value.forEach((v) => params.append(key, v));
      } else {
        params.append(key, value);
      }
    }
  }
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export { sendJson, sendResult, toQueryString };
