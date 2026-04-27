import { useState, useEffect } from "react";
import api from "../../api/axios";
import { Card, Badge } from "../../components/ui";

function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const { data } = await api.get("/admin/appointments");
      setAppointments(data);
    } catch (err) { console.error(err); }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case "completed": return "success";
      case "confirmed": return "info";
      case "rejected": return "danger";
      default: return "warning";
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <header>
        <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Case Archives</p>
        <h2 className="text-5xl font-black tracking-tight text-white">Consultation <span className="text-green-400">Log</span></h2>
        <p className="text-gray-500 font-medium mt-2">Comprehensive history of institutional medical encounters.</p>
      </header>

      <Card className="shadow-2xl border-gray-800/50" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#1e293b]/20 border-b border-gray-800">
              <tr>
                <th className="p-8 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Patient</th>
                <th className="p-8 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Practitioner</th>
                <th className="p-8 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Schedule</th>
                <th className="p-8 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50 text-white">
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-24 text-center text-gray-500 font-medium italic">Retrieving case records from central server...</td>
                </tr>
              ) : (
                appointments.map((a) => (
                  <tr key={a._id} className="hover:bg-gray-800/10 transition-colors group">
                    <td className="p-8 font-black text-xl text-white group-hover:text-green-400 transition-colors">{a.patient?.name}</td>
                    <td className="p-8 text-gray-300 font-bold">Dr. {a.doctor?.name || "Unassigned"}</td>
                    <td className="p-8">
                       <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{new Date(a.date).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                       <p className="text-[10px] font-mono text-gray-600 mt-1 uppercase">Ref: {a._id.slice(-8)}</p>
                    </td>
                    <td className="p-8">
                      <Badge variant={getStatusVariant(a.status)} className="px-6 py-2">
                        {a.status}
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}



export default AdminAppointments;
