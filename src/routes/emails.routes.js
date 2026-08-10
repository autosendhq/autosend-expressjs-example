import { Router } from "express";
import * as controller from "../controllers/emails.controller.js";

// Mounted at /mails — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/send", controller.send);
router.post("/bulk", controller.bulk);

export default router;
