import React, { useState } from "react";
import { Plus } from "lucide-react";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";

import OrderForm from "../components/orders/OrderForm";
import OrderStats from "../components/orders/OrderStats";
import OrderTable from "../components/orders/OrderTable";
import useOrders from "../../hooks/useOrders";
import OrderModal from "../components/orders/OrderModal";

const OrdersPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const {
    orders,
    loading,
    refreshing,
    totalRevenue,
    addOrder,
    updateOrder,
    deleteOrder,
    handleRefresh,
  } = useOrders();

  const handleSaveOrder = async (orderData) => {
    try {
      if (selectedOrder) {
        await updateOrder(selectedOrder.id, orderData);
      } else {
        await addOrder(orderData);
      }
      closeModal();
    } catch (error) {
      console.error("Error saving order:", error);
      alert("Error saving order. Please try again.");
    }
  };

  const handleDeleteOrder = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await deleteOrder(id);
      } catch (error) {
        console.error("Error deleting order:", error);
        alert("Error deleting order. Please try again.");
      }
    }
  };

  const openModal = (order = null) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
  };

  const monthlyOrders = orders.filter((o) => {
    const date = new Date(o.order_date);
    const now = new Date();
    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  }).length;

  const pendingOrders = orders.filter(
    (o) => o.status?.toLowerCase() === "pending",
  ).length;

  const filteredOrders = orders.filter(
    (order) =>
      order.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `#${order.id}`.includes(searchTerm),
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <PageHeader
        title="Orders & Invoices"
        description="Manage and track all customer orders"
        onRefresh={handleRefresh}
        isRefreshing={refreshing}
        actionButton={{
          label: "New Order",
          icon: Plus,
          onClick: () => openModal(),
        }}
      />

      <OrderStats
        totalOrders={orders.length}
        totalRevenue={totalRevenue}
        monthlyOrders={monthlyOrders}
        pendingOrders={pendingOrders}
      />

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search orders by customer name or order ID..."
      />

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mt-6">
        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">All Orders</h2>
          <p className="text-sm text-gray-500 mt-1">
            Complete list of all customer orders
          </p>
        </div>

        <OrderTable
          orders={filteredOrders}
          onEdit={openModal}
          onDelete={handleDeleteOrder}
          searchTerm={searchTerm}
        />
      </div>

      <OrderModal isOpen={showModal} onClose={closeModal}>
        <OrderForm
          order={selectedOrder}
          onSave={handleSaveOrder}
          onCancel={closeModal}
        />
      </OrderModal>
    </div>
  );
};

export default OrdersPage;
