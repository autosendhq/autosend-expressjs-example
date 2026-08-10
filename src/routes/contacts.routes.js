import { Router } from "express";
import * as controller from "../controllers/contacts.controller.js";

// Mounted at /contacts — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/", controller.create);
router.post("/upsert", controller.upsert);
router.post("/bulk-update", controller.bulkUpdate);
router.post("/search-by-emails", controller.searchByEmails);
router.post("/remove", controller.remove);
// Static paths registered before "/:id" so they aren't shadowed by it.
router.delete("/user-id/:userId", controller.deleteByUserId);
router.get("/:id", controller.get);
router.delete("/:id", controller.delete);
router.get("/:id/unsubscribe-groups", controller.getUnsubscribeGroups);

export default router;
