import express from "express";
import { getOrders, createOrder, updateOrderStatus } from "../controllers/orderController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/", getOrders);
router.post("/", createOrder);
router.put("/:id", admin, updateOrderStatus);

export default router;
