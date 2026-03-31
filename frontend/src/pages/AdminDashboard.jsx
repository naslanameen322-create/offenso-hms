import { useState, useEffect } from "react";
import api from "../api/axios";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [lab, setLab] = useState([]);
  const [pharmacy, setPharmacy] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const { data } = await api.get("/admin/stats");
    setStats(data);
  };

  const fetchUsers = async () => {
    const { data } = await api.get("/admin/users");
    setUsers(data);
  };

  const fetchAppointments = async () => {
    const { data } = await api.get("/admin/appointments");
    setAppointments(data);
  };

  const fetchLab = async () => {
    const { data } = await api.get("/admin/lab");
    setLab(data);
  };

  const fetchPharmacy = async () => {
    const { data } = await api.get("/admin/pharmacy");
    setPharmacy(data);
  };

  const fetchDoctors = async () => {
    const { data } = await api.get("/admin/doctors");
    setDoctors(data);
  };

  // 🔄 Role update
  const updateRole = async (id, role) => {
    await api.put(`/admin/users/${id}/role`, { role });
    fetchUsers();
  };

  // ❌ Delete user
  const deleteUser = async (id) => {
    await api.delete(`/admin/users/${id}`);
    fetchUsers();
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-white p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Admin <span className="text-green-400">Dashboard</span>
        </h1>

        {/* 🔥 TABS */}
        <div className="flex flex-wrap gap-3 mb-8">
          {["overview", "users", "doctors", "appointments", "lab", "pharmacy"].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);

                if (tab === "users") fetchUsers();
                if (tab === "appointments") fetchAppointments();
                if (tab === "lab") fetchLab();
                if (tab === "pharmacy") fetchPharmacy();
                if (tab === "doctors") fetchDoctors();
              }}
              className={`px-4 py-2 rounded-lg capitalize ${
                activeTab === tab
                  ? "bg-green-500 text-black font-semibold"
                  : "bg-[#0f172a] border border-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 📊 OVERVIEW */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: "Patients", value: stats.totalPatients },
              { label: "Doctors", value: stats.totalDoctors },
              { label: "Appointments", value: stats.totalAppointments },
              { label: "Pending Tests", value: stats.pendingTests },
              { label: "Pending Medicines", value: stats.pendingMedicines },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#0f172a] p-6 rounded-xl border border-gray-700"
              >
                <p className="text-gray-400">{item.label}</p>
                <p className="text-2xl font-bold text-green-400">
                  {item.value || 0}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* 👥 USERS */}
        {activeTab === "users" && (
          <div className="space-y-4">
            {users.map((u) => (
              <div
                key={u._id}
                className="bg-[#0f172a] p-4 rounded-lg border border-gray-700 flex justify-between items-center"
              >
                <div>
                  <p>{u.name}</p>
                  <p className="text-sm text-gray-400">{u.email}</p>
                  <p className="text-sm text-green-400">{u.role}</p>
                </div>

                <div className="flex gap-2">
                  <select
                    onChange={(e) => updateRole(u._id, e.target.value)}
                    className="bg-black text-white px-2 py-1 rounded"
                  >
                    <option>Change Role</option>
                    <option value="patient">Patient</option>
                    <option value="doctor">Doctor</option>
                    <option value="lab">Lab</option>
                    <option value="pharmacy">Pharmacy</option>
                    <option value="admin">Admin</option>
                  </select>

                  <button
                    onClick={() => deleteUser(u._id)}
                    className="bg-red-500 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 🩺 DOCTORS */}
        {activeTab === "doctors" && (
          <div className="space-y-4">
            {doctors.map((d) => (
              <div
                key={d._id}
                className="bg-[#0f172a] p-4 rounded-lg border border-gray-700"
              >
                <p className="font-semibold">{d.name}</p>
                <p className="text-gray-400 text-sm">{d.department}</p>
              </div>
            ))}
          </div>
        )}

        {/* 📅 APPOINTMENTS */}
        {activeTab === "appointments" && (
          <div className="space-y-4">
            {appointments.map((a) => (
              <div
                key={a._id}
                className="bg-[#0f172a] p-4 rounded-lg border border-gray-700"
              >
                <p>{a.patient?.name} → {a.doctor?.name}</p>
                <p className="text-gray-400 text-sm">
                  {new Date(a.date).toDateString()}
                </p>
                <p className="text-sm">{a.status}</p>
              </div>
            ))}
          </div>
        )}

        {/* 🧪 LAB */}
        {activeTab === "lab" && (
          <div className="space-y-4">
            {lab.map((l) => (
              <div
                key={l._id}
                className="bg-[#0f172a] p-4 rounded-lg border border-gray-700"
              >
                <p>{l.patient?.name}</p>
                <p className="text-gray-400 text-sm">
                  {l.tests?.join(", ")}
                </p>
                <p>{l.testStatus}</p>
              </div>
            ))}
          </div>
        )}

        {/* 💊 PHARMACY */}
        {activeTab === "pharmacy" && (
          <div className="space-y-4">
            {pharmacy.map((p) => (
              <div
                key={p._id}
                className="bg-[#0f172a] p-4 rounded-lg border border-gray-700"
              >
                <p>{p.patient?.name}</p>
                <p className="text-gray-400 text-sm">
                  {p.medicines?.join(", ")}
                </p>
                <p>{p.medicineStatus}</p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default AdminDashboard;