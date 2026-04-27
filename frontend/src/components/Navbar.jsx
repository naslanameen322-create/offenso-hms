import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-[#0b1220]/70 backdrop-blur-2xl border-b border-gray-800/50 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* 🛡️ LOGO */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform">
            <span className="text-[#0b1220] text-xl font-black">O</span>
          </div>

          <h1 className="text-white font-black text-xl tracking-tight">
            Offenso <span className="text-green-400">Health</span>
          </h1>
        </Link>

        {/* 🌐 NAV LINKS */}
        <div className="hidden md:flex items-center gap-10">
          {isHome ? (
            <>
              <a href="#home" className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-green-400 transition-colors">
                Overview
              </a>
              <a href="#doctors" className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-green-400 transition-colors">
                Specialists
              </a>
              <a href="#labs" className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-green-400 transition-colors">
                Laboratories
              </a>
            </>
          ) : (
            <>
               <Link to="/" className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-green-400 transition-colors">
                Return Home
              </Link>
              {token && (
                <Link to="/patient/profile" className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-green-400 transition-colors">
                  My Profile
                </Link>
              )}
            </>
          )}
        </div>

        {/* 🔥 ACTIONS */}
        <div className="flex items-center gap-6">
          {!token ? (
            <>
              <Link
                to="/login"
                className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors"
              >
                Sign In
              </Link>

              <Link
                to="/signup"
                className="bg-green-500 hover:bg-green-600 text-[#0b1220] px-6 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-[0.2em] shadow-lg shadow-green-500/20 transition-all hover:scale-105 active:scale-95"
              >
                Join Now
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4">
               <Link
                to="/patient"
                className="bg-[#1e293b] text-gray-200 px-5 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-[0.2em] border border-gray-800 hover:border-gray-700 transition-all"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="text-[11px] font-black uppercase tracking-[0.2em] text-red-400 hover:text-red-300 transition-colors"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;