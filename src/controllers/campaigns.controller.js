import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /campaigns
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/campaigns", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /campaigns
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.rest(`/campaigns${toQueryString(req.query)}`);
  sendResult(res, result);
});

// GET /campaigns/:id
export const get = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/campaigns/${id}`);
  sendResult(res, result);
});

// PATCH /campaigns/:id
export const update = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/campaigns/${id}`, {
    method: HTTP_METHODS.PATCH,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// DELETE /campaigns/:id
const deleteHandler = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/campaigns/${id}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

// POST /campaigns/:id/pause
export const pause = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/campaigns/${id}/pause`, {
    method: HTTP_METHODS.POST,
  });
  sendResult(res, result);
});

// POST /campaigns/:id/resume
export const resume = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/campaigns/${id}/resume`, {
    method: HTTP_METHODS.POST,
  });
  sendResult(res, result);
});

// POST /campaigns/:id/abort
export const abort = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/campaigns/${id}/abort`, {
    method: HTTP_METHODS.POST,
  });
  sendResult(res, result);
});

export { deleteHandler as delete };
