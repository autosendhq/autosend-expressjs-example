import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /suppression-groups
export const create = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/suppression-groups", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /suppression-groups
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.rest(
    `/suppression-groups${toQueryString(req.query)}`
  );
  sendResult(res, result);
});

// GET /suppression-groups/:groupId
// :groupId is the short code (e.g. CZCRN) returned by create/list.
export const get = asyncHandler(async (req, res) => {
  const groupId = encodeURIComponent(req.params.groupId);
  const result = await autosend.rest(`/suppression-groups/${groupId}`);
  sendResult(res, result);
});

// PUT /suppression-groups/:groupId
export const update = asyncHandler(async (req, res) => {
  const groupId = encodeURIComponent(req.params.groupId);
  const result = await autosend.rest(`/suppression-groups/${groupId}`, {
    method: HTTP_METHODS.PUT,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// DELETE /suppression-groups/:groupId
const deleteHandler = asyncHandler(async (req, res) => {
  const groupId = encodeURIComponent(req.params.groupId);
  const result = await autosend.rest(`/suppression-groups/${groupId}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

// POST /suppression-groups/emails/suppress
// Body: { groupId, emails, reason?, isGlobal? }
export const bulkSuppress = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/suppression-groups/emails/suppress", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// POST /suppression-groups/emails/unsuppress
// Body: { groupId, emails, isGlobal? }
export const bulkUnsuppress = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/suppression-groups/emails/unsuppress", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// POST /suppression-groups/entries
// Body: { groupId, email?, page?, limit?, reason?, search?, startDate?, endDate?, isGlobal? }
export const searchEntries = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/suppression-groups/entries", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

export { deleteHandler as delete };
