// controllers/orderController.js
import * as OrderModel from "../models/orderModel.js";

// Get all orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await OrderModel.getAllOrders();
    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json([]);
  }
};

// Get order by ID
export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await OrderModel.getOrderById(id);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({ error: error.message });
  }
};

// Create new order
export const createOrder = async (req, res) => {
  try {
    const orderData = req.body;
    const result = await OrderModel.createOrder(orderData);
    res.status(201).json(result);
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ error: error.message });
  }
};

// Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updated = await OrderModel.updateOrderStatus(id, status);

    if (!updated) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json({ id, status, updated: true });
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ error: error.message });
  }
};

// Update entire order
export const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const orderData = req.body;

    const result = await OrderModel.updateOrder(id, orderData);
    res.json(result);
  } catch (error) {
    console.error("Error updating order:", error);
    res.status(500).json({ error: error.message });
  }
};

// Delete order
export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await OrderModel.deleteOrder(id);

    if (!result.deleted) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json(result);
  } catch (error) {
    console.error("Error deleting order:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get orders by customer
export const getOrdersByCustomer = async (req, res) => {
  try {
    const { customerId } = req.params;
    const orders = await OrderModel.getOrdersByCustomer(customerId);
    res.json(orders);
  } catch (error) {
    console.error("Error fetching customer orders:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get orders by status
export const getOrdersByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const orders = await OrderModel.getOrdersByStatus(status);
    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders by status:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get order statistics
export const getOrderStats = async (req, res) => {
  try {
    const stats = await OrderModel.getOrderStats();
    res.json(stats);
  } catch (error) {
    console.error("Error fetching order stats:", error);
    res.status(500).json({ error: error.message });
  }
};