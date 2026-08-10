import { Router } from "express";
import * as controller from "../controllers/domains.controller.js";

// Mounted at /domains — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/", controller.add);
router.get("/", controller.list);
router.get("/:domainId", controller.get);
router.delete("/:domainId", controller.delete);
router.post("/:domainId/verify", controller.verify);
router.post("/:domainId/inbound/enable", controller.enableInbound);
router.post("/:domainId/inbound/disable", controller.disableInbound);

export default router;
