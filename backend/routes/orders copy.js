import express from "express";
import {
  getOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  deleteOrder,
  getOrdersByCustomer,
  getOrdersByStatus,
  getMonthlyRevenue,
} from "../controllers/orderController.js";

const router = express.Router();

router.get("/", getOrders);
router.get("/:id", getOrderById);
router.get("/customer/:customerId", getOrdersByCustomer);
router.get("/status/:status", getOrdersByStatus);
router.get("/revenue/:year/:month", getMonthlyRevenue);
router.post("/", createOrder);
router.put("/:id/status", updateOrderStatus);
router.delete("/:id", deleteOrder);

export default router;
