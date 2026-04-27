import { useNavigate, useLocation } from "react-router-dom";

function StaffLayout({ children, roleName }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/staff-login");
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-gray-200">
      {/* 🔝 STAFF TOP BAR */}
      <nav className="border-b border-gray-800 bg-[#0f172a]/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black tracking-tight">
              {roleName} <span className="text-green-400">Portal</span>
            </h1>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mt-1">Hospital Management System</p>
          </div>
          <div className="flex items-center gap-6">
             <div className="hidden md:block text-right">
                <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Active Session</p>
                <p className="text-xs font-bold text-green-400">System Authorized</p>
             </div>
             <button 
               onClick={handleLogout}
               className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-red-500/20"
             >
                Sign Out
             </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 md:p-10">
        {children}
      </main>
    </div>
  );
}

export default StaffLayout;
