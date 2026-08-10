import { Router } from "express";
import * as controller from "../controllers/templates.controller.js";

// Mounted at /templates — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/", controller.create);
router.get("/", controller.list);
// "/search" registered before "/:id" so it isn't shadowed.
router.get("/search", controller.search);
router.get("/:id", controller.get);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);
router.patch("/:id/preview-text", controller.updatePreviewText);

export default router;
