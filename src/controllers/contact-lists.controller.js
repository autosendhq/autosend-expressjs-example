import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /contact-lists
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/contact-lists", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /contact-lists
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.rest(
    `/contact-lists${toQueryString(req.query)}`
  );
  sendResult(res, result);
});

// GET /contact-lists/:id
export const get = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/contact-lists/${id}`);
  sendResult(res, result);
});

// DELETE /contact-lists/:id
const deleteHandler = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/contact-lists/${id}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

// POST /contact-lists/contacts/bulk-add
// Body: { contactListId, emails? | contactIds? }
export const bulkAddContacts = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/contact-lists/contacts/bulk-add", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// POST /contact-lists/contacts/search
// Body: { contactListId, ...filters }
export const getContacts = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/contact-lists/contacts/search", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// POST /contact-lists/:id/contacts/remove
// Body: { emails }
export const removeContacts = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.rest(`/contact-lists/${id}/contacts/remove`, {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

export { deleteHandler as delete };
