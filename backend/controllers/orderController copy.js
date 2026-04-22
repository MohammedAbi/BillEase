import * as OrderModel from "../models/orderModel.js";

// Hent alle ordre
export const getOrders = (req, res) => {
  OrderModel.getAllOrders((err, results) => {
    if (err) {
      console.error("Error fetching orders:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
};

// Hent ordre by ID med items
export const getOrderById = (req, res) => {
  const { id } = req.params;
  OrderModel.getOrderById(id, (err, order) => {
    if (err) {
      console.error("Error fetching order:", err);
      return res.status(500).json({ error: err.message });
    }
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(order);
  });
};

// Opprett ny ordre
export const createOrder = (req, res) => {
  const { customer_id, order_date, due_date, status, total_amount, items } =
    req.body;

  // Validering
  if (!customer_id || !order_date) {
    return res
      .status(400)
      .json({ error: "Customer ID and order date are required" });
  }

  OrderModel.createOrder(req.body, (err, result) => {
    if (err) {
      console.error("Error creating order:", err);
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({
      id: result.id,
      message: "Order created successfully",
    });
  });
};

// Oppdater ordre status
export const updateOrderStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: "Status is required" });
  }

  OrderModel.updateOrderStatus(id, status, (err) => {
    if (err) {
      console.error("Error updating order status:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Order status updated successfully" });
  });
};

// Slett ordre
export const deleteOrder = (req, res) => {
  const { id } = req.params;

  OrderModel.deleteOrder(id, (err) => {
    if (err) {
      console.error("Error deleting order:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Order deleted successfully" });
  });
};

// Hent ordre by kunde
export const getOrdersByCustomer = (req, res) => {
  const { customerId } = req.params;
  OrderModel.getOrdersByCustomer(customerId, (err, results) => {
    if (err) {
      console.error("Error fetching orders by customer:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
};

// Hent ordre by status
export const getOrdersByStatus = (req, res) => {
  const { status } = req.params;
  OrderModel.getOrdersByStatus(status, (err, results) => {
    if (err) {
      console.error("Error fetching orders by status:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
};

// Hent månedlig revenue
export const getMonthlyRevenue = (req, res) => {
  const { year, month } = req.params;
  OrderModel.getMonthlyRevenue(year, month, (err, result) => {
    if (err) {
      console.error("Error calculating revenue:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({
      year,
      month,
      revenue: result[0]?.revenue || 0,
    });
  });
};
