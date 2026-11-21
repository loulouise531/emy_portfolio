import express from "express";
import {
    getProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject,
    deleteAllProjects
} from "../controllers/project.controller.js";
import {
    requireSignin,
    requireAdmin
} from "../controllers/auth.controller.js";

const router = express.Router();

router.get("/", getProjects);
router.get("/:id", getProjectById);
router.post("/", requireSignin, requireAdmin, createProject);
router.put("/:id", requireSignin, requireAdmin, updateProject);
router.delete("/:id", requireSignin, requireAdmin, deleteProject);
router.delete("/", requireSignin, requireAdmin, deleteAllProjects);

export default router;