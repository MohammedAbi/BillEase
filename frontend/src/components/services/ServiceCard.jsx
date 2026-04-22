import React from "react";
import { Edit2, Trash2, DollarSign, Wrench } from "lucide-react";

const ServiceCard = ({ service, onEdit, onDelete, index }) => {
  const gradientClass =
    index % 2 === 0
      ? "from-blue-100 to-blue-200"
      : "from-green-100 to-green-200";
  const iconColor = index % 2 === 0 ? "text-blue-600" : "text-green-600";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 bg-gradient-to-br ${gradientClass} rounded-xl flex items-center justify-center`}
            >
              <Wrench className={iconColor} size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {service.name}
              </h3>
              <p className="text-xs text-gray-500">Service #{service.id}</p>
            </div>
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(service)}
              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => onDelete(service.id)}
              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2 min-h-[40px]">
          {service.description || "No description provided"}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1">
            <DollarSign size={18} className="text-gray-400" />
            <span className="text-xl font-bold text-blue-600">
              {Number(service.price).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
          <span className="text-xs text-gray-400">One-time fee</span>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
