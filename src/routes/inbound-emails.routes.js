import { Router } from "express";
import * as controller from "../controllers/inbound-emails.controller.js";

// Mounted at /inbound-emails — see RESOURCES in src/routes/index.js.
const router = Router();

router.get("/messages", controller.list);
router.get("/messages/:id", controller.get);
router.post("/messages/:id/reply", controller.reply);
router.get(
  "/messages/:id/attachments/:attachmentId",
  controller.downloadAttachment
);

export default router;
