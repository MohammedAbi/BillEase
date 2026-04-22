// hooks/useOrders.js
import { useState, useEffect } from "react";
import api from "../src/services/api.js";

const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get("/orders");

      // Check if response.data
      let ordersData = [];
      if (Array.isArray(response.data)) {
        ordersData = response.data;
      } else if (response.data && Array.isArray(response.data.data)) {
        ordersData = response.data.data;
      } else if (response.data && typeof response.data === "object") {
        ordersData = response.data.orders || [];
      }

      setOrders(ordersData);
    } catch (error) {
      console.error("Error loading orders:", error);
      setOrders([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const addOrder = async (orderData) => {
    try {
      const response = await api.post("/orders", orderData);
      await loadOrders();
      return response.data;
    } catch (error) {
      console.error("Error adding order:", error);
      throw error;
    }
  };

  const updateOrder = async (id, orderData) => {
    try {
      const response = await api.put(`/orders/${id}`, orderData);
      await loadOrders();
      return response.data;
    } catch (error) {
      console.error("Error updating order:", error);
      throw error;
    }
  };

  const deleteOrder = async (id) => {
    try {
      await api.delete(`/orders/${id}`);
      await loadOrders();
    } catch (error) {
      console.error("Error deleting order:", error);
      throw error;
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadOrders();
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // Calculate total revenue
  const totalRevenue = Array.isArray(orders)
    ? orders.reduce((sum, order) => sum + Number(order.total_amount || 0), 0)
    : 0;

  return {
    orders: Array.isArray(orders) ? orders : [],
    loading,
    refreshing,
    totalRevenue,
    addOrder,
    updateOrder,
    deleteOrder,
    handleRefresh,
  };
};

export default useOrders;
