import React from "react";

export const Card = ({ children, className = "", noPadding = false, hover = true }) => (
  <div className={`bg-[#0f172a] border border-gray-800 rounded-[2.5rem] shadow-xl overflow-hidden transition-all duration-300 ${hover ? "hover:border-gray-700 hover:shadow-2xl" : ""} ${className}`}>
    <div className={noPadding ? "" : "p-6 md:p-8"}>
      {children}
    </div>
  </div>
);
