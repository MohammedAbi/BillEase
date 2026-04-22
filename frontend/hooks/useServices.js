import { useState, useEffect } from "react";
import api from "../src/services/api";

const useServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadServices = async () => {
    try {
      setLoading(true);
      const response = await api.get("/services");
      setServices(response.data);
    } catch (error) {
      console.error("Error loading services:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const addService = async (serviceData) => {
    try {
      const response = await api.post("/services", serviceData);
      await loadServices();
      return response.data;
    } catch (error) {
      console.error("Error adding service:", error);
      throw error;
    }
  };

  const updateService = async (id, serviceData) => {
    try {
      const response = await api.put(`/services/${id}`, serviceData);
      await loadServices();
      return response.data;
    } catch (error) {
      console.error("Error updating service:", error);
      throw error;
    }
  };

  const deleteService = async (id) => {
    try {
      await api.delete(`/services/${id}`);
      await loadServices();
    } catch (error) {
      console.error("Error deleting service:", error);
      throw error;
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadServices();
  };

  useEffect(() => {
    loadServices();
  }, []);

  // Calculate statistics
  const totalRevenue = services.reduce(
    (sum, service) => sum + Number(service.price || 0),
    0,
  );

  const averagePrice = services.length > 0 ? totalRevenue / services.length : 0;

  return {
    services,
    loading,
    refreshing,
    totalRevenue,
    averagePrice,
    addService,
    updateService,
    deleteService,
    handleRefresh,
  };
};

export default useServices;
