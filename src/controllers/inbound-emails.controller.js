import autosend from "../services/autosend.service.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult } from "../utils/http.js";

// GET /inbound-emails/messages
// Query: ?from=&to=&threadId=&search=&dateFrom=&dateTo=&page=&limit=
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.sdk().inboundEmails.list(req.query);
  sendResult(res, result);
});

// GET /inbound-emails/messages/:id
export const get = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.sdk().inboundEmails.get(id);
  sendResult(res, result);
});

// POST /inbound-emails/messages/:id/reply
export const reply = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const result = await autosend.sdk().inboundEmails.reply(id, req.body);
  sendResult(res, result);
});

// GET /inbound-emails/messages/:id/attachments/:attachmentId
export const downloadAttachment = asyncHandler(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  const attachmentId = encodeURIComponent(req.params.attachmentId);
  const result = await autosend
    .sdk()
    .inboundEmails.getAttachmentDownloadUrl(id, attachmentId);
  sendResult(res, result);
});
