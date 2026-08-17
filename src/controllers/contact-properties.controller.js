import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /contact-properties
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/contact-properties", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /contact-properties
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.rest(
    `/contact-properties${toQueryString(req.query)}`
  );
  sendResult(res, result);
});

// GET /contact-properties/:name
export const get = asyncHandler(async (req, res) => {
  const name = encodeURIComponent(req.params.name);
  const result = await autosend.rest(`/contact-properties/name/${name}`);
  sendResult(res, result);
});

// DELETE /contact-properties/:name
const deleteHandler = asyncHandler(async (req, res) => {
  const name = encodeURIComponent(req.params.name);
  const result = await autosend.rest(`/contact-properties/name/${name}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

export { deleteHandler as delete };
