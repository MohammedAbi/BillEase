// controllers/serviceController.js
import * as ServiceModel from "../models/serviceModel.js";

// Get all services
export const getServices = async (req, res) => {
  try {
    const services = await ServiceModel.getAllServices();
    res.json(services);
  } catch (error) {
    console.error("Error fetching services:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get service by ID
export const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await ServiceModel.getServiceById(id);
    
    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }
    
    res.json(service);
  } catch (error) {
    console.error("Error fetching service:", error);
    res.status(500).json({ error: error.message });
  }
};

// Create new service
export const createService = async (req, res) => {
  try {
    const serviceData = req.body;
    const result = await ServiceModel.createService(serviceData);
    res.status(201).json(result);
  } catch (error) {
    console.error("Error creating service:", error);
    res.status(500).json({ error: error.message });
  }
};

// Update service
export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const serviceData = req.body;
    
    const result = await ServiceModel.updateService(id, serviceData);
    
    if (!result.updated) {
      return res.status(404).json({ error: "Service not found" });
    }
    
    res.json(result);
  } catch (error) {
    console.error("Error updating service:", error);
    res.status(500).json({ error: error.message });
  }
};

// Delete service
export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await ServiceModel.deleteService(id);
    
    if (!result.deleted) {
      return res.status(404).json({ error: "Service not found" });
    }
    
    res.json(result);
  } catch (error) {
    console.error("Error deleting service:", error);
    res.status(500).json({ error: error.message });
  }
};