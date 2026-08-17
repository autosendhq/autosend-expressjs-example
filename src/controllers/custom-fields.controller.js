import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /custom-fields
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/custom-fields", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /custom-fields
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.rest(
    `/custom-fields${toQueryString(req.query)}`
  );
  sendResult(res, result);
});

// GET /custom-fields/:name
export const get = asyncHandler(async (req, res) => {
  const name = encodeURIComponent(req.params.name);
  const result = await autosend.rest(`/custom-fields/fieldName/${name}`);
  sendResult(res, result);
});

// DELETE /custom-fields/:name
const deleteHandler = asyncHandler(async (req, res) => {
  const name = encodeURIComponent(req.params.name);
  const result = await autosend.rest(`/custom-fields/fieldName/${name}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

export { deleteHandler as delete };
