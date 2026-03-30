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
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/90 backdrop-blur-xl border-b border-green-500/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* 🛡️ LOGO */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-md flex items-center justify-center">
            <span className="text-black font-bold">🛡️</span>
          </div>

          <h1 className="text-white font-semibold text-lg">
            Offenso <span className="text-green-400">Hospital</span>
          </h1>
        </div>

        {/* 🌐 NAV LINKS */}
        {isHome ? (
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#home" className="text-gray-300 hover:text-green-400">
              Home
            </a>
            <a href="#doctors" className="text-gray-300 hover:text-green-400">
              Doctors
            </a>
            <a href="#labs" className="text-gray-300 hover:text-green-400">
              Labs
            </a>

            <Link
              to="/appointment"
              className="text-gray-300 hover:text-green-400"
            >
              Appointment
            </Link>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-6 text-sm">
            {token && (
              <Link
                to="/patient"
                className="text-gray-300 hover:text-green-400"
              >
                Dashboard
              </Link>
            )}

            <Link to="/" className="text-gray-300 hover:text-green-400">
              Home
            </Link>
          </div>
        )}

        {/* 🔥 RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* If NOT logged in */}
          {!token && (
            <>
              <Link
                to="/login"
                className="text-gray-300 hover:text-green-400 text-sm"
              >
                Login
              </Link>

              <Link
                to="/appointment"
                className="bg-gradient-to-r from-green-400 to-green-600 text-black px-4 py-2 rounded-md text-sm font-semibold hover:scale-105 transition"
              >
                Book Now
              </Link>
            </>
          )}

          {/* If logged in */}
          {token && (
            <>
              <Link
                to="/patient"
                className="text-gray-300 hover:text-green-400 text-sm"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-2 rounded-md text-sm text-white"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;