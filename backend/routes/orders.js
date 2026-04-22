// routes/orders.js
import express from "express";
import * as OrderController from "../controllers/orderController.js";

const router = express.Router();

// Order routes
router.get("/", OrderController.getAllOrders);
router.get("/stats", OrderController.getOrderStats);
router.get("/status/:status", OrderController.getOrdersByStatus);
router.get("/customer/:customerId", OrderController.getOrdersByCustomer);
router.get("/:id", OrderController.getOrderById);

router.post("/", OrderController.createOrder);

router.put("/:id", OrderController.updateOrder);
router.patch("/:id/status", OrderController.updateOrderStatus);

router.delete("/:id", OrderController.deleteOrder);

export default router;
