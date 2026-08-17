import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult } from "../utils/http.js";

// POST /contacts
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.sdk().contacts.create(req.body);
  sendResult(res, result);
});

// POST /contacts/upsert
export const upsert = asyncHandler(async (req, res) => {
  const result = await autosend.sdk().contacts.upsert(req.body);
  sendResult(res, result);
});

// POST /contacts/bulk-update
export const bulkUpdate = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/contacts/bulk-update", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// POST /contacts/search-by-emails
export const searchByEmails = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/contacts/search/emails", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// POST /contacts/remove
export const remove = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/contacts/remove", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /contacts/:id/unsubscribe-groups
export const getUnsubscribeGroups = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/contacts/${id}/unsubscribe-groups`);
  sendResult(res, result);
});

// DELETE /contacts/user-id/:userId
export const deleteByUserId = asyncHandler(async (req, res) => {
  const userId = encodeURIComponent(req.params.userId);
  const result = await autosend.rest(`/contacts/email/userId/${userId}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

// GET /contacts/:id
export const get = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.sdk().contacts.get(id);
  sendResult(res, result);
});

// DELETE /contacts/:id
const deleteHandler = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.sdk().contacts.delete(id);
  sendResult(res, result);
});

export { deleteHandler as delete };
