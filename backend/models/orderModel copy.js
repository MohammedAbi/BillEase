import db from "../config/database.js";

// Hent alle ordre med kundenavn
export const getAllOrders = (callback) => {
  const query = `
    SELECT o.*, c.name as customer_name 
    FROM orders o
    JOIN customers c ON o.customer_id = c.id
    ORDER BY o.order_date DESC
  `;
  db.query(query, callback);
};

// Hent ordre by ID med alle items
export const getOrderById = (id, callback) => {
  const orderQuery = `
    SELECT o.*, c.name as customer_name, c.email, c.phone, c.address
    FROM orders o
    JOIN customers c ON o.customer_id = c.id
    WHERE o.id = ?
  `;

  db.query(orderQuery, [id], (err, orderResults) => {
    if (err) return callback(err);
    if (orderResults.length === 0) return callback(null, null);

    const itemsQuery = `
      SELECT oi.*, s.name, s.description, s.category
      FROM order_items oi
      JOIN services s ON oi.service_id = s.id
      WHERE oi.order_id = ?
      ORDER BY oi.sort_order
    `;

    db.query(itemsQuery, [id], (err, itemsResults) => {
      if (err) return callback(err);
      const order = { ...orderResults[0], items: itemsResults };
      callback(null, order);
    });
  });
};

// Opprett ny ordre med items (transaction)
export const createOrder = (orderData, callback) => {
  const { customer_id, order_date, due_date, status, total_amount, items } =
    orderData;

  db.beginTransaction((err) => {
    if (err) return callback(err);

    db.query(
      "INSERT INTO orders (customer_id, order_date, due_date, status, total_amount) VALUES (?, ?, ?, ?, ?)",
      [customer_id, order_date, due_date, status, total_amount],
      (err, result) => {
        if (err) {
          return db.rollback(() => callback(err));
        }

        const orderId = result.insertId;

        if (!items || items.length === 0) {
          db.commit((err) => {
            if (err) return db.rollback(() => callback(err));
            callback(null, { id: orderId });
          });
          return;
        }

        let completed = 0;
        let hasError = false;

        items.forEach((item, index) => {
          db.query(
            "INSERT INTO order_items (order_id, service_id, quantity, unit_price, subtotal, sort_order) VALUES (?, ?, ?, ?, ?, ?)",
            [
              orderId,
              item.service_id,
              item.quantity,
              item.unit_price,
              item.subtotal,
              index,
            ],
            (err) => {
              if (err && !hasError) {
                hasError = true;
                return db.rollback(() => callback(err));
              }

              completed++;
              if (completed === items.length && !hasError) {
                db.commit((err) => {
                  if (err) return db.rollback(() => callback(err));
                  callback(null, { id: orderId });
                });
              }
            },
          );
        });
      },
    );
  });
};

// Oppdater ordre status
export const updateOrderStatus = (id, status, callback) => {
  db.query(
    "UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?",
    [status, id],
    callback,
  );
};

// Slett ordre (kaskade vil slette items)
export const deleteOrder = (id, callback) => {
  db.query("DELETE FROM orders WHERE id=?", [id], callback);
};

// Hent ordre by kunde
export const getOrdersByCustomer = (customerId, callback) => {
  db.query(
    "SELECT * FROM orders WHERE customer_id = ? ORDER BY order_date DESC",
    [customerId],
    callback,
  );
};

// Hent ordre by status
export const getOrdersByStatus = (status, callback) => {
  const query = `
    SELECT o.*, c.name as customer_name 
    FROM orders o
    JOIN customers c ON o.customer_id = c.id
    WHERE o.status = ?
    ORDER BY o.order_date DESC
  `;
  db.query(query, [status], callback);
};

// Beregn månedlig revenue
export const getMonthlyRevenue = (year, month, callback) => {
  db.query(
    `SELECT SUM(total_amount) as revenue 
     FROM orders 
     WHERE YEAR(order_date) = ? AND MONTH(order_date) = ? AND status = 'completed'`,
    [year, month],
    callback,
  );
};
