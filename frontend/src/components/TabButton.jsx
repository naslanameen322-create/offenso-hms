function TabButton({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-5 py-2.5 text-sm font-bold capitalize transition ${
        active
          ? "bg-blue-600 text-white shadow-lg shadow-blue-100"
          : "bg-white text-slate-500 ring-1 ring-slate-200 hover:text-blue-700"
      }`}
    >
      {children}
    </button>
  );
}

export default TabButton;
