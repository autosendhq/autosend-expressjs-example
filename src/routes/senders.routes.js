import { Router } from "express";
import * as controller from "../controllers/senders.controller.js";

// Mounted at /senders — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/", controller.create);
router.get("/", controller.list);
router.get("/:id", controller.get);
router.delete("/:id", controller.delete);

export default router;
