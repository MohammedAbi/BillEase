import React, { useState } from "react";
import { Plus, Wrench } from "lucide-react";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";

import ServiceForm from "../components/services/ServiceForm";
import ServiceStats from "../components/services/ServiceStats";

import Modal from "../components/Modal";
import ServiceCard from "../components/services/ServiceCard";
import useServices from "../../hooks/useServices";

const ServicesPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const {
    services,
    loading,
    refreshing,
    totalRevenue,
    averagePrice,
    addService,
    updateService,
    deleteService,
    handleRefresh,
  } = useServices();

  const handleSaveService = async (serviceData) => {
    try {
      if (editingService) {
        await updateService(editingService.id, serviceData);
      } else {
        await addService(serviceData);
      }
      closeModal();
    } catch (error) {
      console.error("Error saving service:", error);
      alert("Error saving service. Please try again.");
    }
  };

  const handleDeleteService = async (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        await deleteService(id);
      } catch (error) {
        console.error("Error deleting service:", error);
        alert("Error deleting service. Please try again.");
      }
    }
  };

  const openModal = (service = null) => {
    console.log("Opening modal", service);
    setEditingService(service);
    setShowModal(true);
  };

  const closeModal = () => {
    console.log("Closing modal");
    setShowModal(false);
    setEditingService(null);
  };

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <PageHeader
        title="Services"
        description="Manage your service offerings and pricing"
        onRefresh={handleRefresh}
        isRefreshing={refreshing}
        actionButton={{
          label: "Add Service",
          icon: Plus,
          onClick: () => openModal(),
        }}
      />

      <ServiceStats
        totalServices={services.length}
        totalRevenue={totalRevenue}
        averagePrice={averagePrice}
      />

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search services by name..."
      />

      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {filteredServices.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={idx}
              onEdit={openModal}
              onDelete={handleDeleteService}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center mt-6">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Wrench size={32} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No services found
          </h3>
          <p className="text-gray-500 mb-4">
            {searchTerm
              ? "Try adjusting your search"
              : "Get started by adding your first service"}
          </p>
          {!searchTerm && (
            <button
              onClick={() => openModal()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus size={18} />
              Add Service
            </button>
          )}
        </div>
      )}

      <Modal isOpen={showModal} onClose={closeModal}>
        <ServiceForm
          service={editingService}
          onSave={handleSaveService}
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
};

export default ServicesPage;
