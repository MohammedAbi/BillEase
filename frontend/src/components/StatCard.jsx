import React from "react";
import { TrendingUp } from "lucide-react";

const StatCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div
            className={`${color} p-3 rounded-xl shadow-lg transform group-hover:scale-105 transition-transform`}
          >
            <Icon className="text-white" size={24} />
          </div>
          <TrendingUp
            className="text-gray-400 group-hover:text-green-500 transition-colors"
            size={20}
          />
        </div>
        <p className="text-sm text-gray-500 mb-1">{title}</p>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
