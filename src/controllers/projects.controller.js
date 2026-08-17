import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /account/projects (account-level key)
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.accountRest("/account/projects", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /account/projects (account-level key)
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.accountRest(
    `/account/projects${toQueryString(req.query)}`
  );
  sendResult(res, result);
});

// GET /account/projects/:id (account-level key)
export const get = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.accountRest(`/account/projects/${id}`);
  sendResult(res, result);
});

// DELETE /account/projects/:id (account-level key)
const deleteHandler = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.accountRest(`/account/projects/${id}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

export { deleteHandler as delete };
