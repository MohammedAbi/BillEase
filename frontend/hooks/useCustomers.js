import { useState, useEffect } from "react";
import api from "../src/services/api";

const useCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/customers");
      setCustomers(response.data);
    } catch (error) {
      console.error("Error loading customers:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const addCustomer = async (customerData) => {
    try {
      const response = await api.post("/customers", customerData);
      await loadCustomers();
      return response.data;
    } catch (error) {
      console.error("Error adding customer:", error);
      throw error;
    }
  };

  const updateCustomer = async (id, customerData) => {
    try {
      const response = await api.put(`/customers/${id}`, customerData);
      await loadCustomers();
      return response.data;
    } catch (error) {
      console.error("Error updating customer:", error);
      throw error;
    }
  };

  const deleteCustomer = async (id) => {
    try {
      await api.delete(`/customers/${id}`);
      await loadCustomers();
    } catch (error) {
      console.error("Error deleting customer:", error);
      throw error;
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadCustomers();
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  return {
    customers,
    loading,
    refreshing,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    handleRefresh,
  };
};

export default useCustomers;
