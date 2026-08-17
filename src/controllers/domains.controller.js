import autosend from "../services/autosend.service.js";
import HTTP_METHODS from "../constants/http-methods.js";
import asyncHandler from "../middlewares/async-handler.js";
import { sendResult, toQueryString } from "../utils/http.js";

// POST /domains
export const add = asyncHandler(async (req, res) => {
  const result = await autosend.rest("/domains", {
    method: HTTP_METHODS.POST,
    body: JSON.stringify(req.body),
  });
  sendResult(res, result);
});

// GET /domains
export const list = asyncHandler(async (req, res) => {
  const result = await autosend.rest(`/domains${toQueryString(req.query)}`);
  sendResult(res, result);
});

// GET /domains/:domainId
// :domainId is the opaque ID returned by POST/GET /domains, not the domain name.
export const get = asyncHandler(async (req, res) => {
  const domainId = encodeURIComponent(req.params.domainId);
  const result = await autosend.rest(`/domains/${domainId}`);
  sendResult(res, result);
});

// DELETE /domains/:domainId
const deleteHandler = asyncHandler(async (req, res) => {
  const domainId = encodeURIComponent(req.params.domainId);
  const result = await autosend.rest(`/domains/${domainId}`, {
    method: HTTP_METHODS.DELETE,
  });
  sendResult(res, result);
});

// POST /domains/:domainId/verify
export const verify = asyncHandler(async (req, res) => {
  const domainId = encodeURIComponent(req.params.domainId);
  const result = await autosend.rest(`/domains/${domainId}/verify`, {
    method: HTTP_METHODS.POST,
  });
  sendResult(res, result);
});

// POST /domains/:domainId/inbound/enable
export const enableInbound = asyncHandler(async (req, res) => {
  const domainId = encodeURIComponent(req.params.domainId);
  const result = await autosend.rest(`/domains/${domainId}/inbound/enable`, {
    method: HTTP_METHODS.POST,
  });
  sendResult(res, result);
});

// POST /domains/:domainId/inbound/disable
export const disableInbound = asyncHandler(async (req, res) => {
  const domainId = encodeURIComponent(req.params.domainId);
  const result = await autosend.rest(`/domains/${domainId}/inbound/disable`, {
    method: HTTP_METHODS.POST,
  });
  sendResult(res, result);
});

export { deleteHandler as delete };
