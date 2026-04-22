import React from "react";
import { RefreshCw } from "lucide-react";

const PageHeader = ({
  title,
  description,
  onRefresh,
  isRefreshing,
  actionButton,
}) => {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-600 mt-1">{description}</p>
        </div>
        <div className="flex gap-3">
          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              <RefreshCw
                size={18}
                className={isRefreshing ? "animate-spin" : ""}
              />
              <span>Refresh</span>
            </button>
          )}
          {actionButton && (
            <button
              onClick={actionButton.onClick}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {actionButton.icon && <actionButton.icon size={18} />}
              {actionButton.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
