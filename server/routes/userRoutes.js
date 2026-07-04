import express from "express";
import { getUsers, updateUser } from "../controllers/userController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/", admin, getUsers);
router.put("/:id", updateUser);

export default router;
