import { Router } from "express";
import * as controller from "../controllers/custom-fields.controller.js";

// Mounted at /custom-fields — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/", controller.create);
router.get("/", controller.list);
router.get("/fieldName/:name", controller.get);
router.delete("/fieldName/:name", controller.delete);

export default router;
