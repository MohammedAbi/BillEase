import * as CustomerModel from "../models/customerModel.js";

export const getCustomers = (req, res) => {
  CustomerModel.getAllCustomers((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

export const createCustomer = (req, res) => {
  CustomerModel.createCustomer(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, ...req.body });
  });
};

export const updateCustomer = (req, res) => {
  CustomerModel.updateCustomer(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: req.params.id, ...req.body });
  });
};

export const getCustomerById = (req, res) => {
  CustomerModel.getCustomerById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "Customer not found" });
    res.json(results[0]);
  });
};

export const deleteCustomer = (req, res) => {
  CustomerModel.deleteCustomer(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Customer deleted" });
  });
};

export const searchCustomers = (req, res) => {
  const { q } = req.query;
  CustomerModel.searchCustomers(q, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};
