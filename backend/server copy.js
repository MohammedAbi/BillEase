import express from "express";
import { corsMiddleware } from "./middleware/cors.js";
import customerRoutes from "./routes/customers.js";
import serviceRoutes from "./routes/services.js";
import orderRoutes from "./routes/orders.js";
import "./config/database.js";

const app = express();

// Middleware
app.use(corsMiddleware);
app.use(express.json());

// Routes
app.use("/api/customers", customerRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/orders", orderRoutes);

// Start server
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
// import express from "express";
// import mysql from "mysql2";
// import cors from "cors";

// const app = express();
// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   }),
// );
// app.use(express.json());

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "root",
//   database: "service_app",
// });

// // Koble til database
// db.connect((err) => {
//   if (err) {
//     console.error("❌ Database connection failed:", err);
//     console.log("💡 Starting with mock data mode...");
//     // Kjør uten database (mock data)
//     startMockServer();
//   } else {
//     console.log("✅ Connected to MySQL database");
//     startRealServer();
//   }
// });

// // ============ MOCK DATA MODE (hvis ingen database) ============
// function startMockServer() {
//   // Mock data
//   let customers = [
//     {
//       id: 1,
//       name: "ABC Corporation",
//       email: "contact@abc.com",
//       phone: "12345678",
//       address: "Oslo, Norway",
//     },
//     {
//       id: 2,
//       name: "XYZ Solutions",
//       email: "info@xyz.com",
//       phone: "87654321",
//       address: "Bergen, Norway",
//     },
//     {
//       id: 3,
//       name: "Tech Services",
//       email: "hello@tech.com",
//       phone: "34567890",
//       address: "Trondheim, Norway",
//     },
//   ];

//   let services = [
//     {
//       id: 1,
//       name: "Oil Analysis",
//       description: "Standard oil analysis",
//       price: 150,
//     },
//     {
//       id: 2,
//       name: "Vibration Test",
//       description: "Vibration analysis",
//       price: 200,
//     },
//     { id: 3, name: "Thermography", description: "Thermal imaging", price: 180 },
//   ];

//   let orders = [
//     {
//       id: 1,
//       customer_id: 1,
//       order_date: "2024-01-15",
//       status: "completed",
//       total_amount: 620,
//     },
//     {
//       id: 2,
//       customer_id: 2,
//       order_date: "2024-01-14",
//       status: "pending",
//       total_amount: 230,
//     },
//   ];

//   let order_items = [
//     {
//       id: 1,
//       order_id: 1,
//       service_id: 1,
//       quantity: 2,
//       unit_price: 150,
//       subtotal: 300,
//     },
//     {
//       id: 2,
//       order_id: 1,
//       service_id: 2,
//       quantity: 1,
//       unit_price: 200,
//       subtotal: 200,
//     },
//     {
//       id: 3,
//       order_id: 2,
//       service_id: 1,
//       quantity: 1,
//       unit_price: 150,
//       subtotal: 150,
//     },
//   ];

//   let nextId = { customers: 4, services: 4, orders: 3, order_items: 4 };

//   // Customers CRUD
//   app.get("/api/customers", (req, res) => {
//     res.json(customers);
//   });

//   app.post("/api/customers", (req, res) => {
//     const newCustomer = { id: nextId.customers++, ...req.body };
//     customers.push(newCustomer);
//     res.json(newCustomer);
//   });

//   app.put("/api/customers/:id", (req, res) => {
//     const id = parseInt(req.params.id);
//     const index = customers.findIndex((c) => c.id === id);
//     if (index !== -1) {
//       customers[index] = { ...customers[index], ...req.body };
//       res.json(customers[index]);
//     } else {
//       res.status(404).json({ error: "Customer not found" });
//     }
//   });

//   app.delete("/api/customers/:id", (req, res) => {
//     const id = parseInt(req.params.id);
//     customers = customers.filter((c) => c.id !== id);
//     res.json({ message: "Customer deleted" });
//   });

//   // Services CRUD
//   app.get("/api/services", (req, res) => {
//     res.json(services);
//   });

//   app.post("/api/services", (req, res) => {
//     const newService = { id: nextId.services++, ...req.body };
//     services.push(newService);
//     res.json(newService);
//   });

//   app.put("/api/services/:id", (req, res) => {
//     const id = parseInt(req.params.id);
//     const index = services.findIndex((s) => s.id === id);
//     if (index !== -1) {
//       services[index] = { ...services[index], ...req.body };
//       res.json(services[index]);
//     } else {
//       res.status(404).json({ error: "Service not found" });
//     }
//   });

//   app.delete("/api/services/:id", (req, res) => {
//     const id = parseInt(req.params.id);
//     services = services.filter((s) => s.id !== id);
//     res.json({ message: "Service deleted" });
//   });

//   // Orders CRUD
//   app.get("/api/orders", (req, res) => {
//     const ordersWithCustomers = orders.map((order) => ({
//       ...order,
//       customer_name: customers.find((c) => c.id === order.customer_id)?.name,
//     }));
//     res.json(ordersWithCustomers);
//   });

//   app.get("/api/orders/:id", (req, res) => {
//     const id = parseInt(req.params.id);
//     const order = orders.find((o) => o.id === id);
//     if (!order) return res.status(404).json({ error: "Order not found" });

//     const customer = customers.find((c) => c.id === order.customer_id);
//     const items = order_items
//       .filter((item) => item.order_id === id)
//       .map((item) => ({
//         ...item,
//         name: services.find((s) => s.id === item.service_id)?.name,
//         description: services.find((s) => s.id === item.service_id)
//           ?.description,
//       }));

//     res.json({ ...order, customer_name: customer?.name, items });
//   });

//   app.post("/api/orders", (req, res) => {
//     const { customer_id, order_date, status, total_amount, items } = req.body;
//     const newOrder = {
//       id: nextId.orders++,
//       customer_id,
//       order_date,
//       status,
//       total_amount,
//     };
//     orders.push(newOrder);

//     if (items && items.length > 0) {
//       items.forEach((item) => {
//         order_items.push({
//           id: nextId.order_items++,
//           order_id: newOrder.id,
//           ...item,
//         });
//       });
//     }

//     res.json(newOrder);
//   });

//   app.put("/api/orders/:id", (req, res) => {
//     const id = parseInt(req.params.id);
//     const index = orders.findIndex((o) => o.id === id);
//     if (index !== -1) {
//       orders[index] = { ...orders[index], ...req.body };
//       res.json(orders[index]);
//     } else {
//       res.status(404).json({ error: "Order not found" });
//     }
//   });

//   app.delete("/api/orders/:id", (req, res) => {
//     const id = parseInt(req.params.id);
//     orders = orders.filter((o) => o.id !== id);
//     order_items = order_items.filter((item) => item.order_id !== id);
//     res.json({ message: "Order deleted" });
//   });

//   console.log("🚀 Mock server running with test data");
// }

// // ============ REAL DATABASE MODE ============
// function startRealServer() {
//   // Customers
//   app.get("/api/customers", (req, res) => {
//     db.query("SELECT * FROM customers ORDER BY name", (err, results) => {
//       if (err) return res.status(500).json(err);
//       res.json(results);
//     });
//   });

//   app.post("/api/customers", (req, res) => {
//     const { name, email, phone, address } = req.body;
//     db.query(
//       "INSERT INTO customers (name, email, phone, address) VALUES (?, ?, ?, ?)",
//       [name, email, phone, address],
//       (err, result) => {
//         if (err) return res.status(500).json(err);
//         res.json({ id: result.insertId, name, email, phone, address });
//       },
//     );
//   });

//   app.put("/api/customers/:id", (req, res) => {
//     const { name, email, phone, address } = req.body;
//     db.query(
//       "UPDATE customers SET name=?, email=?, phone=?, address=? WHERE id=?",
//       [name, email, phone, address, req.params.id],
//       (err) => {
//         if (err) return res.status(500).json(err);
//         res.json({ id: req.params.id, name, email, phone, address });
//       },
//     );
//   });

//   app.delete("/api/customers/:id", (req, res) => {
//     db.query("DELETE FROM customers WHERE id=?", [req.params.id], (err) => {
//       if (err) return res.status(500).json(err);
//       res.json({ message: "Customer deleted" });
//     });
//   });

//   // Services
//   app.get("/api/services", (req, res) => {
//     db.query("SELECT * FROM services ORDER BY name", (err, results) => {
//       if (err) return res.status(500).json(err);
//       res.json(results);
//     });
//   });

//   app.post("/api/services", (req, res) => {
//     const { name, description, price } = req.body;
//     db.query(
//       "INSERT INTO services (name, description, price) VALUES (?, ?, ?)",
//       [name, description, price],
//       (err, result) => {
//         if (err) return res.status(500).json(err);
//         res.json({ id: result.insertId, name, description, price });
//       },
//     );
//   });

//   app.put("/api/services/:id", (req, res) => {
//     const { name, description, price } = req.body;
//     db.query(
//       "UPDATE services SET name=?, description=?, price=? WHERE id=?",
//       [name, description, price, req.params.id],
//       (err) => {
//         if (err) return res.status(500).json(err);
//         res.json({ id: req.params.id, name, description, price });
//       },
//     );
//   });

//   app.delete("/api/services/:id", (req, res) => {
//     db.query("DELETE FROM services WHERE id=?", [req.params.id], (err) => {
//       if (err) return res.status(500).json(err);
//       res.json({ message: "Service deleted" });
//     });
//   });

//   // Orders
//   app.get("/api/orders", (req, res) => {
//     const query = `
//             SELECT o.*, c.name as customer_name
//             FROM orders o
//             JOIN customers c ON o.customer_id = c.id
//             ORDER BY o.order_date DESC
//         `;
//     db.query(query, (err, results) => {
//       if (err) return res.status(500).json(err);
//       res.json(results);
//     });
//   });

//   app.get("/api/orders/:id", (req, res) => {
//     const orderQuery = `
//             SELECT o.*, c.name as customer_name, c.email, c.phone
//             FROM orders o
//             JOIN customers c ON o.customer_id = c.id
//             WHERE o.id = ?
//         `;

//     db.query(orderQuery, [req.params.id], (err, orderResults) => {
//       if (err) return res.status(500).json(err);
//       if (orderResults.length === 0)
//         return res.status(404).json({ error: "Order not found" });

//       const itemsQuery = `
//                 SELECT oi.*, s.name, s.description
//                 FROM order_items oi
//                 JOIN services s ON oi.service_id = s.id
//                 WHERE oi.order_id = ?
//             `;

//       db.query(itemsQuery, [req.params.id], (err, itemsResults) => {
//         if (err) return res.status(500).json(err);
//         res.json({ ...orderResults[0], items: itemsResults });
//       });
//     });
//   });

//   app.post("/api/orders", (req, res) => {
//     const { customer_id, order_date, status, total_amount, items } = req.body;

//     db.beginTransaction((err) => {
//       if (err) return res.status(500).json(err);

//       db.query(
//         "INSERT INTO orders (customer_id, order_date, status, total_amount) VALUES (?, ?, ?, ?)",
//         [customer_id, order_date, status, total_amount],
//         (err, result) => {
//           if (err) {
//             return db.rollback(() => res.status(500).json(err));
//           }

//           const orderId = result.insertId;

//           if (!items || items.length === 0) {
//             db.commit((err) => {
//               if (err) return db.rollback(() => res.status(500).json(err));
//               res.json({
//                 id: orderId,
//                 customer_id,
//                 order_date,
//                 status,
//                 total_amount,
//               });
//             });
//             return;
//           }

//           let completed = 0;
//           let hasError = false;

//           items.forEach((item) => {
//             db.query(
//               "INSERT INTO order_items (order_id, service_id, quantity, unit_price, subtotal) VALUES (?, ?, ?, ?, ?)",
//               [
//                 orderId,
//                 item.service_id,
//                 item.quantity,
//                 item.unit_price,
//                 item.subtotal,
//               ],
//               (err) => {
//                 if (err && !hasError) {
//                   hasError = true;
//                   return db.rollback(() => res.status(500).json(err));
//                 }

//                 completed++;
//                 if (completed === items.length && !hasError) {
//                   db.commit((err) => {
//                     if (err)
//                       return db.rollback(() => res.status(500).json(err));
//                     res.json({
//                       id: orderId,
//                       customer_id,
//                       order_date,
//                       status,
//                       total_amount,
//                     });
//                   });
//                 }
//               },
//             );
//           });
//         },
//       );
//     });
//   });

//   app.delete("/api/orders/:id", (req, res) => {
//     db.query("DELETE FROM orders WHERE id=?", [req.params.id], (err) => {
//       if (err) return res.status(500).json(err);
//       res.json({ message: "Order deleted" });
//     });
//   });

//   console.log("✅ Real database server running");
// }

// // ============ START SERVER ============
// app.listen(5001, () => {
//   console.log("🚀 Server running on port 5001");
// });
