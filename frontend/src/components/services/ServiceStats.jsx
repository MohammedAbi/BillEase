import React from "react";
import { Wrench, DollarSign, TrendingUp } from "lucide-react";

const ServiceStats = ({ totalServices, totalRevenue, averagePrice }) => {
  const statCards = [
    {
      title: "Total Services",
      value: totalServices,
      icon: Wrench,
      color: "bg-blue-500",
    },
    {
      title: "Total Value",
      value: `$${totalRevenue.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      icon: DollarSign,
      color: "bg-green-500",
    },
    {
      title: "Average Price",
      value: `$${averagePrice.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      icon: TrendingUp,
      color: "bg-purple-500",
    },
    {
      title: "Active Services",
      value: totalServices,
      icon: Wrench,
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
                <TrendingUp
                  className="text-gray-400 group-hover:text-green-500 transition-colors"
                  size={20}
                />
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

export default ServiceStats;
