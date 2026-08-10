import { Router } from "express";
import * as controller from "../controllers/suppression-groups.controller.js";

// Mounted at /suppression-groups — see RESOURCES in src/routes/index.js.
const router = Router();

router.post("/", controller.create);
router.get("/", controller.list);
// Static paths registered before "/:groupId" so they aren't shadowed by it.
router.post("/emails/suppress", controller.bulkSuppress);
router.post("/emails/unsuppress", controller.bulkUnsuppress);
router.post("/entries", controller.searchEntries);
router.get("/:groupId", controller.get);
router.put("/:groupId", controller.update);
router.delete("/:groupId", controller.delete);

export default router;
