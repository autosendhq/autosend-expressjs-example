import { Router } from "express";
import * as controller from "../controllers/contact-lists.controller.js";

// Mounted at /contact-lists — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/", controller.create);
router.get("/", controller.list);
// Static paths registered before "/:id" so they aren't shadowed by it.
router.post("/contacts/bulk-add", controller.bulkAddContacts);
router.post("/contacts/search", controller.getContacts);
router.get("/:id", controller.get);
router.delete("/:id", controller.delete);
router.post("/:id/contacts/remove", controller.removeContacts);

export default router;
