import React from "react";

const CustomerAvatar = ({ name }) => {
  const getInitials = (name) => {
    return name?.charAt(0)?.toUpperCase() || "?";
  };

  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
        <span className="text-blue-700 text-sm font-medium">
          {getInitials(name)}
        </span>
      </div>
      <span className="text-sm text-gray-900 font-medium">{name || "N/A"}</span>
    </div>
  );
};

export default CustomerAvatar;
