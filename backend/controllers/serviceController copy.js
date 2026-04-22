import * as ServiceModel from "../models/serviceModel.js";

// Hent alle tjenester
export const getServices = (req, res) => {
  ServiceModel.getAllServices((err, results) => {
    if (err) {
      console.error("Error fetching services:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
};

// Hent en tjeneste by ID
export const getServiceById = (req, res) => {
  const { id } = req.params;
  ServiceModel.getServiceById(id, (err, result) => {
    if (err) {
      console.error("Error fetching service:", err);
      return res.status(500).json({ error: err.message });
    }
    if (!result || result.length === 0) {
      return res.status(404).json({ error: "Service not found" });
    }
    res.json(result[0]);
  });
};

// Opprett ny tjeneste
export const createService = (req, res) => {
  const { name, description, price, category, estimated_duration_days } =
    req.body;

  // Validering
  if (!name || !price) {
    return res.status(400).json({ error: "Name and price are required" });
  }

  ServiceModel.createService(req.body, (err, result) => {
    if (err) {
      console.error("Error creating service:", err);
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({
      id: result.insertId,
      ...req.body,
    });
  });
};

// Oppdater tjeneste
export const updateService = (req, res) => {
  const { id } = req.params;

  ServiceModel.updateService(id, req.body, (err) => {
    if (err) {
      console.error("Error updating service:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({
      id: parseInt(id),
      ...req.body,
    });
  });
};

// Slett tjeneste
export const deleteService = (req, res) => {
  const { id } = req.params;

  ServiceModel.deleteService(id, (err) => {
    if (err) {
      console.error("Error deleting service:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Service deleted successfully" });
  });
};

// Hent tjenester by kategori
export const getServicesByCategory = (req, res) => {
  const { category } = req.params;
  ServiceModel.getServicesByCategory(category, (err, results) => {
    if (err) {
      console.error("Error fetching services by category:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
};
