import { Link, useLocation } from "react-router-dom";

function AdminLayout({ children, title }) {
  const location = useLocation();

  const getLinkClass = (path) => {
    const isActive = location.pathname === path || (path !== "/admin" && location.pathname.startsWith(path));
    if (isActive) {
      return "flex items-center gap-3 px-6 py-4 bg-blue-600/20 text-white border-l-4 border-[#2184BE] transition-all duration-200 cursor-pointer active:opacity-80";
    }
    return "flex items-center gap-3 px-6 py-4 text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer active:opacity-80 border-l-4 border-transparent";
  };

  return (
    <div className="bg-background text-on-background antialiased min-h-screen">
      {/* NavigationDrawer */}
      <nav className="fixed left-0 top-0 h-screen w-[260px] z-50 bg-[#0E1F44] border-r border-slate-800 shadow-2xl shadow-blue-900/20 flex flex-col font-['Inter'] antialiased tracking-tight">
        <div className="text-xl font-bold text-white tracking-wide px-6 py-8">
          MedCore HMS
        </div>
        <div className="flex-1 overflow-y-auto">
          <ul className="flex flex-col gap-1">
            {/* Dashboard */}
            <li>
              <Link to="/admin" className={getLinkClass("/admin")}>
                <span className="material-symbols-outlined" style={location.pathname === "/admin" ? { fontVariationSettings: "'FILL' 1" } : {}}>
                  dashboard
                </span>
                <span className="font-label-lg text-label-lg">Dashboard</span>
              </Link>
            </li>
            {/* Patients */}
            <li>
              <Link to="/admin/patients" className={getLinkClass("/admin/patients")}>
                <span className="material-symbols-outlined" style={location.pathname.startsWith("/admin/patients") ? { fontVariationSettings: "'FILL' 1" } : {}}>
                  group
                </span>
                <span className="font-label-lg text-label-lg">Patients</span>
              </Link>
            </li>
            {/* Doctors */}
            <li>
              <Link to="/admin/doctors" className={getLinkClass("/admin/doctors")}>
                <span className="material-symbols-outlined" style={location.pathname.startsWith("/admin/doctors") ? { fontVariationSettings: "'FILL' 1" } : {}}>
                  medical_services
                </span>
                <span className="font-label-lg text-label-lg">Doctors</span>
              </Link>
            </li>
            {/* Appointments */}
            <li>
              <Link to="/admin/appointments" className={getLinkClass("/admin/appointments")}>
                <span className="material-symbols-outlined" style={location.pathname.startsWith("/admin/appointments") ? { fontVariationSettings: "'FILL' 1" } : {}}>
                  event
                </span>
                <span className="font-label-lg text-label-lg">Appointments</span>
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* TopAppBar */}
      <header className="fixed top-0 right-0 w-[calc(100%-260px)] h-16 z-40 bg-white dark:bg-slate-900 border-b border-[#E9ECEF] dark:border-slate-800 shadow-[0px_4px_20px_rgba(14,31,68,0.06)] flex items-center justify-between px-8 font-['Inter'] text-sm font-medium">
        <div className="flex items-center gap-4">
          <div className="relative focus-within:ring-2 focus-within:ring-blue-100 transition-all rounded-full p-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer">
            <span className="material-symbols-outlined">search</span>
          </div>
          <h1 className="text-[#2184BE] font-semibold text-lg hidden md:block">
            {title || "Clinical Overview"}
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative focus-within:ring-2 focus-within:ring-blue-100 transition-all rounded-full p-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold font-label-md text-label-md">
            AD
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="ml-[260px] mt-16 p-margin-page min-h-[calc(100vh-64px)] overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;
