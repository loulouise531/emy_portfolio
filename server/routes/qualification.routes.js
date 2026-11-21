import express from "express";
import {
    getQualifications,
    getQualificationById,
    createQualification,
    updateQualification,
    deleteQualification,
    deleteAllQualifications
} from "../controllers/qualification.controller.js";
import {
    requireSignin,
    requireAdmin
} from "../controllers/auth.controller.js";

const router = express.Router();

router.get("/", getQualifications);
router.get("/:id", getQualificationById);
router.post("/", requireSignin, requireAdmin, createQualification);
router.put("/:id", requireSignin, requireAdmin, updateQualification);
router.delete("/:id", requireSignin, requireAdmin, deleteQualification);
router.delete("/", requireSignin, requireAdmin, deleteAllQualifications);

export default router;