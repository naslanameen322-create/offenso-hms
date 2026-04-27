import { useNavigate } from "react-router-dom";
import { Button } from "../ui/index";

function DoctorLayout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/staff-login");
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-gray-200">
      {/* 🔝 DOCTOR TOP BAR */}
      <nav className="border-b border-gray-800 bg-[#0f172a]/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/20">
               <span className="text-[#0b1220] text-xl font-black">D</span>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight">Clinical <span className="text-green-400">Portal</span></h1>
              <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em] mt-0.5">Medical Practitioner</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
             <div className="hidden md:block text-right">
                <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Status</p>
                <p className="text-xs font-bold text-green-400 flex items-center gap-2 justify-end">
                   <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                   On Duty
                </p>
             </div>
             <Button 
               variant="danger" 
               onClick={handleLogout}
               className="px-5 py-2.5 text-[10px] uppercase tracking-widest"
             >
                Sign Out
             </Button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 md:p-12">
        {children}
      </main>
    </div>
  );
}

export default DoctorLayout;
