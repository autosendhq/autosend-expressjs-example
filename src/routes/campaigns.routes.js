import { Router } from "express";
import * as controller from "../controllers/campaigns.controller.js";

// Mounted at /campaigns — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/", controller.create);
router.get("/", controller.list);
router.get("/:id", controller.get);
router.patch("/:id", controller.update);
router.delete("/:id", controller.delete);
router.post("/:id/pause", controller.pause);
router.post("/:id/resume", controller.resume);
router.post("/:id/abort", controller.abort);

export default router;
