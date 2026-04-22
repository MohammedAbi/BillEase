// models/serviceModel.js
import { queryAsync, withTransaction } from "../config/database.js";

// Get all services
export const getAllServices = async () => {
  const query = "SELECT * FROM services ORDER BY name";
  const results = await queryAsync(query);
  return results;
};

// Get service by ID
export const getServiceById = async (id) => {
  const query = "SELECT * FROM services WHERE id = ?";
  const results = await queryAsync(query, [id]);
  return results[0] || null;
};

// Create new service
export const createService = async (serviceData) => {
  const { name, description, price } = serviceData;
  const query = "INSERT INTO services (name, description, price) VALUES (?, ?, ?)";
  const result = await queryAsync(query, [name, description, price]);
  return { id: result.insertId };
};

// Update service
export const updateService = async (id, serviceData) => {
  const { name, description, price } = serviceData;
  const query = "UPDATE services SET name = ?, description = ?, price = ? WHERE id = ?";
  const result = await queryAsync(query, [name, description, price, id]);
  return { updated: result.affectedRows > 0 };
};

// Delete service
export const deleteService = async (id) => {
  const query = "DELETE FROM services WHERE id = ?";
  const result = await queryAsync(query, [id]);
  return { deleted: result.affectedRows > 0 };
};