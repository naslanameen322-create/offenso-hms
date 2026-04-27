import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import api from "../api/axios";

function AdminPatients() {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      // Assuming there's an endpoint to get all patients for admin
      const { data } = await api.get("/admin/users");
      const patientUsers = data.filter(u => u.role === "patient");
      setPatients(patientUsers);
    } catch (error) {
      console.error("Failed to fetch patients", error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Stable":
        return "bg-[#e2f5ea] text-[#1e8b53]"; // Green
      case "Review":
        return "bg-[#fff8cc] text-[#9c7a00]"; // Yellow/Orange
      case "Urgent":
        return "bg-[#ffe2e5] text-[#d6203c]"; // Red
      default:
        return "bg-surface-variant text-on-surface-variant";
    }
  };

  const staticPatients = [
    { id: "P-1729", name: "Sarah Jenkins", initial: "S", age: 34, gender: "F", lastVisit: "Oct 12, 2023", status: "Stable" },
    { id: "P-2041", name: "Michael Chang", initial: "M", age: 45, gender: "M", lastVisit: "Oct 09, 2023", status: "Review" },
    { id: "P-1023", name: "Elena Rodriguez", initial: "E", age: 28, gender: "F", lastVisit: "Sep 22, 2023", status: "Stable" },
    { id: "P-5590", name: "David Smith", initial: "D", age: 62, gender: "M", lastVisit: "Sep 15, 2023", status: "Urgent" },
  ];

  return (
    <AdminLayout title="Clinical Overview">
      <div className="mb-8">
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-stack-sm">
          Patients
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Manage and view all registered patients.
        </p>
      </div>

      <div className="mb-6 relative">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
          search
        </span>
        <input
          type="text"
          placeholder="Search patients..."
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-surface-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-body-md text-body-md text-on-surface transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(14,31,68,0.06)] border border-surface-container overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold border-b border-surface-variant">Patient Name</th>
                <th className="px-6 py-4 font-semibold border-b border-surface-variant">Patient ID</th>
                <th className="px-6 py-4 font-semibold border-b border-surface-variant">Age/Gender</th>
                <th className="px-6 py-4 font-semibold border-b border-surface-variant">Last Visit</th>
                <th className="px-6 py-4 font-semibold border-b border-surface-variant">Status</th>
              </tr>
            </thead>
            <tbody className="font-body-md text-body-md text-on-surface divide-y divide-surface-variant">
              {staticPatients.map((patient, index) => (
                <tr key={index} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center font-label-lg text-label-lg text-on-secondary-fixed">
                      {patient.initial}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-on-surface">{patient.name}</span>
                      <span className="text-on-surface-variant text-sm text-sm">{patient.name.toLowerCase().replace(" ", ".")}@example.com</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-on-surface-variant">{patient.id}</td>
                  <td className="px-6 py-4 text-on-surface-variant">{patient.age} / {patient.gender}</td>
                  <td className="px-6 py-4 text-on-surface-variant">{patient.lastVisit}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full font-label-sm text-[11px] font-bold tracking-wide ${getStatusColor(patient.status)}`}>
                      {patient.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="px-6 py-4 border-t border-surface-variant flex items-center justify-between">
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Showing 1 to 4 of 128 entries
          </span>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-container transition-colors disabled:opacity-50">
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#006495] text-white font-label-md text-label-md shadow-sm">
              1
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-container transition-colors font-label-md text-label-md">
              2
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-container transition-colors font-label-md text-label-md">
              3
            </button>
            <span className="w-8 h-8 flex items-center justify-center text-on-surface-variant">...</span>
            <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminPatients;
