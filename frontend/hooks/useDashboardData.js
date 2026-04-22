import { useState, useEffect } from "react";
import api from "../src/services/api";

const useDashboardData = () => {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalServices: 0,
    totalOrders: 0,
    totalRevenue: 0,
    recentOrders: [],
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadStats = async () => {
    try {
      setLoading(true);
      const [customers, services, orders] = await Promise.all([
        api.get("/customers"),
        api.get("/services"),
        api.get("/orders"),
      ]);

      const totalRevenue = orders.data.reduce(
        (sum, order) => sum + Number(order.total_amount),
        0,
      );

      setStats({
        totalCustomers: customers.data.length,
        totalServices: services.data.length,
        totalOrders: orders.data.length,
        totalRevenue: totalRevenue,
        recentOrders: orders.data.slice(0, 5),
      });
    } catch (error) {
      console.error("Error loading stats:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadStats();
  };

  useEffect(() => {
    loadStats();
  }, []);

  return { stats, loading, refreshing, handleRefresh };
};

export default useDashboardData;
