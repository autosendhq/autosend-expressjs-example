import { Router } from "express";
import * as controller from "../controllers/contact-properties.controller.js";

// Mounted at /contact-properties — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/", controller.create);
router.get("/", controller.list);
router.get("/name/:name", controller.get);
router.delete("/name/:name", controller.delete);

export default router;
