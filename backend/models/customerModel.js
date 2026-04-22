// models/customerModel.js
import { queryAsync, withTransaction } from "../config/database.js";

// Get all customers
export const getAllCustomers = async () => {
  const query = "SELECT * FROM customers ORDER BY name";
  const results = await queryAsync(query);
  return results || [];
};

// Get customer by ID
export const getCustomerById = async (id) => {
  const query = "SELECT * FROM customers WHERE id = ?";
  const results = await queryAsync(query, [id]);
  return results[0] || null;
};

// Create new customer
export const createCustomer = async (customerData) => {
  const { name, email, phone, address } = customerData;
  const query =
    "INSERT INTO customers (name, email, phone, address) VALUES (?, ?, ?, ?)";
  const result = await queryAsync(query, [name, email, phone, address]);
  return { id: result.insertId };
};

// Update customer
export const updateCustomer = async (id, customerData) => {
  const { name, email, phone, address } = customerData;
  const query =
    "UPDATE customers SET name = ?, email = ?, phone = ?, address = ? WHERE id = ?";
  const result = await queryAsync(query, [name, email, phone, address, id]);
  return { updated: result.affectedRows > 0 };
};

// Delete customer
export const deleteCustomer = async (id) => {
  const query = "DELETE FROM customers WHERE id = ?";
  const result = await queryAsync(query, [id]);
  return { deleted: result.affectedRows > 0 };
};

// Search customers
export const searchCustomers = async (searchTerm) => {
  const query = `
    SELECT * FROM customers 
    WHERE name LIKE ? OR email LIKE ? OR phone LIKE ?
    ORDER BY name
  `;
  const searchPattern = `%${searchTerm}%`;
  const results = await queryAsync(query, [
    searchPattern,
    searchPattern,
    searchPattern,
  ]);
  return results;
};

// Get customer statistics
export const getCustomerStats = async () => {
  const query = `
    SELECT 
      COUNT(*) as total_customers,
      COUNT(CASE WHEN email IS NOT NULL AND email != '' THEN 1 END) as has_email,
      COUNT(CASE WHEN phone IS NOT NULL AND phone != '' THEN 1 END) as has_phone,
      COUNT(CASE WHEN address IS NOT NULL AND address != '' THEN 1 END) as has_address
    FROM customers
  `;
  const results = await queryAsync(query);
  return results[0];
};
