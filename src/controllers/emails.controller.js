import autosend from "../services/autosend.service.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, sendJson } from "../utils/http.js";

// Minimal presence check on the fields the SDK dereferences without guarding.
// Without it, an empty body surfaces as an opaque 500 from inside the SDK
// ("Cannot read properties of undefined") rather than a usable 400.
function missingFields(body, required) {
  return required.filter((field) => !body?.[field]);
}

function sendMissingFields(res, missing) {
  sendJson(res, 400, {
    success: false,
    error: { message: `Missing required field(s): ${missing.join(", ")}` },
    statusCode: 400,
  });
}

// POST /mails/send
export const send = asyncHandler(async (req, res) => {
  const missing = missingFields(req.body, ["from", "to", "subject"]);
  if (missing.length > 0) return sendMissingFields(res, missing);

  const result = await autosend.sdk().emails.send(req.body);
  sendResult(res, result);
});

// POST /mails/bulk
export const bulk = asyncHandler(async (req, res) => {
  const missing = missingFields(req.body, ["from", "recipients"]);
  if (missing.length > 0) return sendMissingFields(res, missing);

  if (!Array.isArray(req.body.recipients) || req.body.recipients.length === 0) {
    return sendMissingFields(res, ["recipients (must be a non-empty array)"]);
  }

  const result = await autosend.sdk().emails.bulk(req.body);
  sendResult(res, result);
});
