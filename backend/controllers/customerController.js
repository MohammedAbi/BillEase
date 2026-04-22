// controllers/customerController.js
import * as CustomerModel from "../models/customerModel.js";

// Get all customers
export const getCustomers = async (req, res) => {
  try {
    const customers = await CustomerModel.getAllCustomers();
    res.json(customers);
  } catch (error) {
    console.error("Error fetching customers:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get customer by ID
export const getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;
    const customer = await CustomerModel.getCustomerById(id);

    if (!customer) {
      return res.status(404).json({ error: "Customer not found" });
    }

    res.json(customer);
  } catch (error) {
    console.error("Error fetching customer:", error);
    res.status(500).json({ error: error.message });
  }
};

// Create new customer
export const createCustomer = async (req, res) => {
  try {
    const customerData = req.body;
    const result = await CustomerModel.createCustomer(customerData);
    res.status(201).json(result);
  } catch (error) {
    console.error("Error creating customer:", error);
    res.status(500).json({ error: error.message });
  }
};

// Update customer
export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const customerData = req.body;

    const result = await CustomerModel.updateCustomer(id, customerData);

    if (!result.updated) {
      return res.status(404).json({ error: "Customer not found" });
    }

    res.json(result);
  } catch (error) {
    console.error("Error updating customer:", error);
    res.status(500).json({ error: error.message });
  }
};

// Delete customer
export const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await CustomerModel.deleteCustomer(id);

    if (!result.deleted) {
      return res.status(404).json({ error: "Customer not found" });
    }

    res.json(result);
  } catch (error) {
    console.error("Error deleting customer:", error);
    res.status(500).json({ error: error.message });
  }
};

// Search customers
export const searchCustomers = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.json([]);
    }
    const customers = await CustomerModel.searchCustomers(q);
    res.json(customers);
  } catch (error) {
    console.error("Error searching customers:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get customer statistics
export const getCustomerStats = async (req, res) => {
  try {
    const stats = await CustomerModel.getCustomerStats();
    res.json(stats);
  } catch (error) {
    console.error("Error fetching customer stats:", error);
    res.status(500).json({ error: error.message });
  }
};
