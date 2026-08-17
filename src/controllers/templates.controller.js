import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /templates
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/templates", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /templates
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.rest(`/templates${toQueryString(req.query)}`);
  sendResult(res, result);
});

// GET /templates/search
// Query: ?query=welcome
export const search = asyncHandler(async (req, res) => {
  const result = await autosend.rest(
    `/templates/search${toQueryString(req.query)}`
  );
  sendResult(res, result);
});

// GET /templates/:id
export const get = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/templates/${id}`);
  sendResult(res, result);
});

// PUT /templates/:id
export const update = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/templates/${id}`, {
    method: HTTP_METHODS.PUT,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// DELETE /templates/:id
const deleteHandler = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/templates/${id}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

// PATCH /templates/:id/preview-text
export const updatePreviewText = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/templates/${id}/preview-text`, {
    method: HTTP_METHODS.PATCH,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

export { deleteHandler as delete };
