import express from "express";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  deleteAllUsers,
  userByID
} from "../controllers/user.controller.js";
import {
  requireSignin,
  hasAuthorization
} from "../controllers/auth.controller.js";

const router = express.Router();

router.param("id", userByID);
router.get("/", getUsers);
router.post("/", createUser);
router.get("/:id", requireSignin, getUserById);
router.put("/:id", requireSignin, hasAuthorization, updateUser);
router.delete("/:id", requireSignin, hasAuthorization, deleteUser);
router.delete("/", deleteAllUsers);

export default router;