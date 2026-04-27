import React from "react";

export const Button = ({ 
  children, 
  variant = "primary", 
  className = "", 
  loading = false, 
  icon, 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-2xl font-black transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";
  
  const variants = {
    primary: "bg-gradient-to-r from-green-400 to-green-600 text-[#0b1220] shadow-lg shadow-green-500/20 hover:scale-[1.02]",
    secondary: "bg-[#1e293b] hover:bg-[#2d3a4f] text-gray-200 border border-gray-800 hover:border-gray-700",
    outline: "bg-transparent border border-gray-800 hover:border-green-500/50 hover:text-green-400 text-gray-400",
    danger: "bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20",
    ghost: "bg-transparent text-gray-500 hover:text-gray-200 hover:bg-gray-800/50"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {loading ? (
        <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
      ) : (
        <>
          {icon && <span>{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
};
