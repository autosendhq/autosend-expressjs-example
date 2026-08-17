import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /events
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/events", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /events
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.rest(`/events${toQueryString(req.query)}`);
  sendResult(res, result);
});

// GET /events/eventName/:name
export const get = asyncHandler(async (req, res) => {
  const name = encodeURIComponent(req.params.name);
  const result = await autosend.rest(`/events/eventName/${name}`);
  sendResult(res, result);
});

// PATCH /events/eventName/:name
export const update = asyncHandler(async (req, res) => {
  const name = encodeURIComponent(req.params.name);
  const result = await autosend.rest(`/events/eventName/${name}`, {
    method: HTTP_METHODS.PATCH,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// DELETE /events/eventName/:name
const deleteHandler = asyncHandler(async (req, res) => {
  const name = encodeURIComponent(req.params.name);
  const result = await autosend.rest(`/events/eventName/${name}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

// POST /events/send
// Body: { eventName, email, data? }
export const send = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/events/send", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

export { deleteHandler as delete };
