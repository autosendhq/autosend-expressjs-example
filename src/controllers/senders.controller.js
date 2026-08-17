import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /senders
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/senders", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /senders
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.rest(`/senders${toQueryString(req.query)}`);
  sendResult(res, result);
});

// GET /senders/:id
export const get = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/senders/${id}`);
  sendResult(res, result);
});

// DELETE /senders/:id
const deleteHandler = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/senders/${id}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

export { deleteHandler as delete };
