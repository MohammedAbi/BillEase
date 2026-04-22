import React from "react";
import { Users, Wrench, FileText, DollarSign } from "lucide-react";
import StatCard from "../components/StatCard";
import Table from "../components/Table";
import StatusBadge from "../components/StatusBadge";
import CustomerAvatar from "../components/CustomerAvatar";
import PageHeader from "../components/PageHeader";
import { formatDate, formatCurrency } from "../../utils/dateUtils.js";
import useDashboardData from "../../hooks/useDashboardData";

const Dashboard = () => {
  const { stats, loading, refreshing, handleRefresh } = useDashboardData();

  const statCards = [
    {
      title: "Total Customers",
      value: stats.totalCustomers,
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "Total Services",
      value: stats.totalServices,
      icon: Wrench,
      color: "bg-green-500",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: FileText,
      color: "bg-purple-500",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(stats.totalRevenue),
      icon: DollarSign,
      color: "bg-yellow-500",
    },
  ];

  const tableColumns = [
    { label: "Order ID", align: "left" },
    { label: "Customer", align: "left" },
    { label: "Date", align: "left" },
    { label: "Status", align: "left" },
    { label: "Amount", align: "right" },
  ];

  const renderOrderRow = (order) => (
    <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
      <td className="px-6 py-4">
        <span className="text-sm font-mono font-medium text-gray-900">
          #{order.id}
        </span>
      </td>
      <td className="px-6 py-4">
        <CustomerAvatar name={order.customer_name} />
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">
            {formatDate(order.order_date)}
          </span>
        </div>
      </td>
      <td className="px-6 py-4">
        <StatusBadge status={order.status} />
      </td>
      <td className="px-6 py-4 text-right">
        <span className="text-sm font-semibold text-gray-900">
          {formatCurrency(order.total_amount)}
        </span>
      </td>
    </tr>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's your business overview"
        onRefresh={handleRefresh}
        isRefreshing={refreshing}
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, idx) => (
          <StatCard key={idx} {...card} />
        ))}
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Recent Orders</h2>
          <p className="text-sm text-gray-500 mt-1">
            Latest 5 orders from your business
          </p>
        </div>
        <Table
          columns={tableColumns}
          data={stats.recentOrders}
          renderRow={renderOrderRow}
        />
      </div>
    </div>
  );
};

export default Dashboard;
