import { Router } from "express";
import * as controller from "../controllers/events.controller.js";

// Mounted at /events — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/", controller.create);
router.get("/", controller.list);
router.post("/send", controller.send);
router.get("/eventName/:name", controller.get);
router.patch("/eventName/:name", controller.update);
router.delete("/eventName/:name", controller.delete);

export default router;
