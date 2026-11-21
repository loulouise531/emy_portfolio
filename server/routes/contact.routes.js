import express from "express";
import {
  getContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
  deleteAllContacts
} from "../controllers/contact.controller.js";
import {
  requireSignin,
  requireAdmin
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/", createContact);
router.get("/", requireSignin, requireAdmin, getContacts);
router.get("/:id", requireSignin, requireAdmin, getContactById);
router.put("/:id", requireSignin, requireAdmin, updateContact);
router.delete("/:id", requireSignin, requireAdmin, deleteContact);
router.delete("/", requireSignin, requireAdmin, deleteAllContacts);

export default router;