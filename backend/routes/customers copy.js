import express from "express";
import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  searchCustomers,
  getCustomerById,
} from "../controllers/customerController.js";

const router = express.Router();

router.get("/", getCustomers);
router.get("/search", searchCustomers);
router.post("/", createCustomer);
router.put("/:id", updateCustomer);
router.put("/:id", getCustomerById);
router.delete("/:id", deleteCustomer);

export default router;
