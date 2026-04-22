// routes/customers.js
import express from "express";
import { 
  getCustomers, 
  getCustomerById, 
  createCustomer, 
  updateCustomer, 
  deleteCustomer,
  searchCustomers,
  getCustomerStats
} from "../controllers/customerController.js";

const router = express.Router();

// Customer routes
router.get("/", getCustomers);
router.get("/stats", getCustomerStats);
router.get("/search", searchCustomers);
router.get("/:id", getCustomerById);

router.post("/", createCustomer);

router.put("/:id", updateCustomer);

router.delete("/:id", deleteCustomer);

export default router;