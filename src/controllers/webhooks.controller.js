import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /webhooks
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/webhooks", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /webhooks
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.rest(`/webhooks${toQueryString(req.query)}`);
  sendResult(res, result);
});

// GET /webhooks/:id
export const get = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/webhooks/${id}`);
  sendResult(res, result);
});

// PUT /webhooks/:id
export const update = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/webhooks/${id}`, {
    method: HTTP_METHODS.PUT,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// DELETE /webhooks/:id
const deleteHandler = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/webhooks/${id}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

// GET /webhooks/:id/logs
export const listDeliveryLogs = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(
    `/webhooks/${id}/logs${toQueryString(req.query)}`
  );
  sendResult(res, result);
});

// POST /webhooks/:id/resend
// Body: { event, data } — the event type to redeliver and its payload.
export const resend = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/webhooks/${id}/resend`, {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /webhooks/:id/reveal
export const revealSecret = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/webhooks/${id}/reveal`);
  sendResult(res, result);
});

export { deleteHandler as delete };
