import { Router } from "express";
import * as controller from "../controllers/webhooks.controller.js";

// Mounted at /webhooks — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/", controller.create);
router.get("/", controller.list);
router.get("/:id", controller.get);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);
router.get("/:id/logs", controller.listDeliveryLogs);
router.post("/:id/resend", controller.resend);
router.get("/:id/reveal", controller.revealSecret);

export default router;
