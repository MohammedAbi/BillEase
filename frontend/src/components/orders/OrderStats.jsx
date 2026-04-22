import React from "react";
import { FileText, Calendar } from "lucide-react";
import { formatCurrency } from "../../../utils/dateUtils";

const OrderStats = ({
  totalOrders,
  totalRevenue,
  monthlyOrders,
  pendingOrders,
}) => {
  const statCards = [
    {
      title: "Total Orders",
      value: totalOrders,
      icon: FileText,
      color: "bg-blue-500",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenue),
      icon: FileText,
      color: "bg-green-500",
    },
    {
      title: "This Month",
      value: monthlyOrders,
      icon: Calendar,
      color: "bg-purple-500",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: FileText,
      color: "bg-yellow-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statCards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`${card.color} p-3 rounded-xl shadow-lg transform group-hover:scale-105 transition-transform`}
                >
                  <Icon className="text-white" size={24} />
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-1">{card.title}</p>
              <p className="text-3xl font-bold text-gray-900">{card.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OrderStats;
