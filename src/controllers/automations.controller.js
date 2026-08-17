import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /automations
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/automations", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /automations
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.rest(`/automations${toQueryString(req.query)}`);
  sendResult(res, result);
});

// GET /automations/:id
export const get = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/automations/${id}`);
  sendResult(res, result);
});

// PATCH /automations/:id
export const update = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/automations/${id}`, {
    method: HTTP_METHODS.PATCH,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// DELETE /automations/:id
const deleteHandler = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/automations/${id}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

// POST /automations/:id/pause
export const pause = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/automations/${id}/pause`, {
    method: HTTP_METHODS.POST,
  });
  sendResult(res, result);
});

// POST /automations/:id/resume
export const resume = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/automations/${id}/resume`, {
    method: HTTP_METHODS.POST,
  });
  sendResult(res, result);
});

export { deleteHandler as delete };
