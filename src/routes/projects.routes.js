import { Router } from "express";
import * as controller from "../controllers/projects.controller.js";

// Mounted at /account/projects — see RESOURCES in src/routes/index.js.
// These are the only account-scoped routes, so they are the only ones needing
// AUTOSEND_ACCOUNT_API_KEY (see src/controllers/projects.controller.js).
const router = Router();

router.post("/", controller.create);
router.get("/", controller.list);
router.get("/:id", controller.get);
router.delete("/:id", controller.delete);

export default router;
