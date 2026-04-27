import { Link, useLocation, useNavigate } from "react-router-dom";

const roleLinks = {
  admin: [
    { label: "Overview", path: "/admin" },
    { label: "Home", path: "/" },
  ],
  doctor: [
    { label: "Appointments", path: "/doctor" },
    { label: "Home", path: "/" },
  ],
  patient: [
    { label: "My Care", path: "/patient" },
    { label: "Book Visit", path: "/appointment" },
    { label: "Home", path: "/" },
  ],
  lab: [
    { label: "Lab Requests", path: "/lab" },
    { label: "Home", path: "/" },
  ],
  pharmacy: [
    { label: "Prescriptions", path: "/pharmacy" },
    { label: "Home", path: "/" },
  ],
};

function DashboardLayout({ role = "patient", title, subtitle, children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-72 border-r border-slate-200 bg-white/95 px-5 py-6 shadow-sm backdrop-blur lg:block">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold text-white">
            OH
          </div>
          <div>
            <p className="text-lg font-bold text-slate-950">Offenso Hospital</p>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-blue-500">
              Care Suite
            </p>
          </div>
        </Link>

        <nav className="mt-10 space-y-2">
          {(roleLinks[role] || roleLinks.patient).map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-6 left-5 right-5 rounded-3xl bg-slate-50 p-4">
          <p className="font-semibold text-slate-900">{user?.name || "Staff User"}</p>
          <p className="text-sm capitalize text-slate-500">{role} portal</p>
          <button onClick={handleLogout} className="btn-secondary mt-4 w-full">
            Logout
          </button>
        </div>
      </aside>

      <main className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 px-5 py-4 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
                {role} dashboard
              </p>
              <h1 className="text-2xl font-bold text-slate-950">{title}</h1>
              {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
            </div>
            <button onClick={handleLogout} className="btn-secondary lg:hidden">
              Logout
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-5 py-8">{children}</div>
      </main>
    </div>
  );
}

export default DashboardLayout;
