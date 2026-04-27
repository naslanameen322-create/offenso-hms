import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../../components/ui";

function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: "Overview", path: "/admin", icon: "📊" },
    { label: "Analytics", path: "/admin/analytics", icon: "📈" },
    { label: "Patients", path: "/admin/patients", icon: "👥" },
    { label: "Doctors", path: "/admin/doctors", icon: "🩺" },
    { label: "Appointments", path: "/admin/appointments", icon: "📅" },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/staff-login");
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-gray-200 flex flex-col md:flex-row">
      
      {/* 🚀 SIDEBAR */}
      <aside className="w-full md:w-72 bg-[#0f172a] border-r border-gray-800 flex flex-col p-8 sticky top-0 md:h-screen">
        <div className="mb-12">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform">
              <span className="text-[#0b1220] text-xl font-black">O</span>
            </div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tight">
                Admin <span className="text-green-400">Hub</span>
              </h1>
              <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em] mt-0.5">Control Center</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                location.pathname === item.path
                  ? "bg-green-500 text-[#0b1220] shadow-xl shadow-green-500/10"
                  : "text-gray-500 hover:bg-gray-800/50 hover:text-gray-200"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 pt-8 border-t border-gray-800">
           <Button 
             variant="danger"
             onClick={handleLogout}
             className="w-full justify-start px-5"
             icon="🚪"
           >
              Sign Out
           </Button>
        </div>
      </aside>

      {/* 📂 CONTENT AREA */}
      <main className="flex-1 overflow-y-auto p-6 md:p-12 custom-scrollbar">
         <div className="max-w-6xl mx-auto">
            <Outlet />
         </div>
      </main>

    </div>
  );
}

export default AdminLayout;
