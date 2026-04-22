// models/orderModel.js
import { queryAsync, withTransaction } from "../config/database.js";

// Get all orders with customer names
export const getAllOrders = async () => {
  const query = `
    SELECT o.*, c.name as customer_name 
    FROM orders o
    JOIN customers c ON o.customer_id = c.id
    ORDER BY o.order_date DESC
  `;
  const results = await queryAsync(query);
  return results || [];
};

// Get order by ID with all items
export const getOrderById = async (id) => {
  // Get order details
  const orderQuery = `
    SELECT o.*, c.name as customer_name, c.email, c.phone, c.address
    FROM orders o
    JOIN customers c ON o.customer_id = c.id
    WHERE o.id = ?
  `;
  const orderRows = await queryAsync(orderQuery, [id]);

  if (!orderRows || orderRows.length === 0) return null;

  // Get order items
  const itemsQuery = `
    SELECT oi.*, s.name, s.description, s.price
    FROM order_items oi
    JOIN services s ON oi.service_id = s.id
    WHERE oi.order_id = ?
    ORDER BY oi.sort_order
  `;
  const itemsRows = await queryAsync(itemsQuery, [id]);

  // Return order with items array
  return {
    ...orderRows[0],
    items: itemsRows || [],
  };
};

// Create new order with items
export const createOrder = async (orderData) => {
  const {
    customer_id,
    order_date,
    due_date,
    status,
    total_amount,
    items = [],
  } = orderData;

  // Clean dates - remove time component if present
  const cleanOrderDate = order_date ? order_date.split("T")[0] : null;
  const cleanDueDate = due_date ? due_date.split("T")[0] : null;

  return await withTransaction(async (connection) => {
    // Insert order header
    const [orderResult] = await connection.query(
      "INSERT INTO orders (customer_id, order_date, due_date, status, total_amount) VALUES (?, ?, ?, ?, ?)",
      [customer_id, cleanOrderDate, cleanDueDate, status, total_amount],
    );

    const orderId = orderResult.insertId;

    // Insert order items if any
    if (items.length > 0) {
      const itemValues = items.map((item, index) => [
        orderId,
        item.service_id,
        item.quantity,
        item.unit_price,
        item.subtotal,
        index,
      ]);

      await connection.query(
        "INSERT INTO order_items (order_id, service_id, quantity, unit_price, subtotal, sort_order) VALUES ?",
        [itemValues],
      );
    }

    return { id: orderId };
  });
};

// Update order status
export const updateOrderStatus = async (id, status) => {
  const query = "UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?";
  const [result] = await queryAsync(query, [status, id]);
  return result.affectedRows > 0;
};

// Update entire order (with items)
export const updateOrder = async (id, orderData) => {
  const {
    customer_id,
    order_date,
    due_date,
    status,
    total_amount,
    items = [],
  } = orderData;

  // Clean dates - remove time component if present
  const cleanOrderDate = order_date ? order_date.split("T")[0] : null;
  const cleanDueDate = due_date ? due_date.split("T")[0] : null;

  return await withTransaction(async (connection) => {
    // Update order header
    await connection.query(
      "UPDATE orders SET customer_id = ?, order_date = ?, due_date = ?, status = ?, total_amount = ?, updated_at = NOW() WHERE id = ?",
      [customer_id, cleanOrderDate, cleanDueDate, status, total_amount, id],
    );

    // Delete existing items
    await connection.query("DELETE FROM order_items WHERE order_id = ?", [id]);

    // Insert new items
    if (items.length > 0) {
      const itemValues = items.map((item, index) => [
        id,
        item.service_id,
        item.quantity,
        item.unit_price,
        item.subtotal,
        index,
      ]);

      await connection.query(
        "INSERT INTO order_items (order_id, service_id, quantity, unit_price, subtotal, sort_order) VALUES ?",
        [itemValues],
      );
    }

    return { id, updated: true };
  });
};

// Delete order
export const deleteOrder = async (id) => {
  return await withTransaction(async (connection) => {
    // Delete items first (foreign key constraint)
    await connection.query("DELETE FROM order_items WHERE order_id = ?", [id]);

    // Delete order
    const [result] = await connection.query("DELETE FROM orders WHERE id = ?", [
      id,
    ]);

    return { id, deleted: result.affectedRows > 0 };
  });
};

// Get orders by customer
export const getOrdersByCustomer = async (customerId) => {
  const query = `
    SELECT o.*, c.name as customer_name 
    FROM orders o
    JOIN customers c ON o.customer_id = c.id
    WHERE o.customer_id = ?
    ORDER BY o.order_date DESC
  `;
  const [rows] = await queryAsync(query, [customerId]);
  return rows;
};

// Get orders by status
export const getOrdersByStatus = async (status) => {
  const query = `
    SELECT o.*, c.name as customer_name 
    FROM orders o
    JOIN customers c ON o.customer_id = c.id
    WHERE o.status = ?
    ORDER BY o.order_date DESC
  `;
  const [rows] = await queryAsync(query, [status]);
  return rows;
};

// Get order statistics
export const getOrderStats = async () => {
  const query = `
    SELECT 
      COUNT(*) as total_orders,
      SUM(total_amount) as total_revenue,
      AVG(total_amount) as average_order_value,
      COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
      COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_orders,
      COUNT(CASE WHEN status = 'cancelled' THEN 1 END) as cancelled_orders
    FROM orders
  `;
  const [rows] = await queryAsync(query);
  return rows[0];
};
