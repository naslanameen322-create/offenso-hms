import React from "react";

export const Input = ({ label, error, className = "", ...props }) => (
  <div className="w-full space-y-2">
    {label && (
      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1 block">
        {label}
      </label>
    )}
    <input
      className={`w-full p-4 rounded-2xl bg-[#0b1220] border border-gray-800 text-white placeholder-gray-600 focus:outline-none focus:border-green-500/50 focus:ring-4 focus:ring-green-500/5 transition-all duration-300 ${error ? "border-red-500/50 focus:border-red-500/50 focus:ring-red-500/5" : ""} ${className}`}
      {...props}
    />
    {error && <p className="text-red-500 text-[10px] font-bold px-1">{error}</p>}
  </div>
);
