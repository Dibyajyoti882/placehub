import { Router } from "express";
import {
  getUsers,
  getUser,
  updateUserProfile,
  deleteUserById,
} from "../controllers/user.controller.js";
import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", protect, adminOnly, getUsers);         // Admin only
router.get("/:id", protect, getUser);                  // Logged in user
router.put("/:id", protect, updateUserProfile);        // Logged in user
router.delete("/:id", protect, adminOnly, deleteUserById); // Admin only

export default router;