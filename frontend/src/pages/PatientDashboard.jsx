import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import MainLayout from "../components/layouts/MainLayout";
import { Card, Button, Input, Badge } from "../components/ui";

function PatientDashboard() {
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [department, setDepartment] = useState("");
  const [reason, setReason] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchAppointments();
    fetchDepartments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const { data } = await api.get("/appointments");
      setAppointments(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchDepartments = async () => {
    try {
      const { data } = await api.get("/doctor/departments");
      setDepartments(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    try {
      await api.post("/appointments", { reason });
      setDepartment("");
      setReason("");
      setShowForm(false);
      fetchAppointments();
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  // 🚥 STATUS MAPPING
  const getStatusVariant = (status) => {
    switch (status) {
      case "pending": return "warning";
      case "confirmed": return "info";
      case "completed": return "success";
      case "rejected": return "danger";
      default: return "neutral";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "pending": return "Awaiting Approval";
      case "confirmed": return "Appointment Scheduled";
      case "completed": return "Consultation Finalised";
      case "rejected": return "Request Declined";
      default: return status;
    }
  };

  return (
    <MainLayout>
      <div className="animate-in fade-in duration-500 space-y-12">
        
        {/* 🔝 DASHBOARD HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
           <div>
              <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Patient Portal</p>
              <h2 className="text-5xl font-black tracking-tight text-white">Welcome back, <span className="text-green-400">{user?.name?.split(" ")[0]}</span>.</h2>
              <p className="text-gray-500 mt-2 font-medium">Manage your medical journey and health records in one place.</p>
           </div>
           <Button
             onClick={() => setShowForm(!showForm)}
             className="w-full md:w-auto px-8 py-4 uppercase tracking-widest text-xs"
             variant={showForm ? "secondary" : "primary"}
             icon={showForm ? "✕" : "＋"}
           >
             {showForm ? "Dismiss Form" : "Book Consultation"}
           </Button>
        </header>

        {/* ➕ BOOKING FORM SECTION */}
        {showForm && (
          <Card className="animate-in slide-in-from-top-6 duration-500 border-green-500/10">
            <form onSubmit={handleBook} className="max-w-3xl space-y-8">
              <div>
                <h3 className="text-2xl font-black text-white mb-1">New Appointment Request</h3>
                <p className="text-gray-500 text-sm">Please provide clinical details for better assessment.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="md:col-span-1">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block px-1">Department</label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full bg-[#0b1220] border border-gray-800 p-4 rounded-2xl text-sm font-bold text-white focus:border-green-500 transition-all outline-none"
                    >
                      <option value="">General Health</option>
                      {departments.map((d, i) => (
                        <option key={i} value={d}>{d}</option>
                      ))}
                    </select>
                 </div>
                 <div className="md:col-span-2">
                    <Input
                      label="Reason for Visit / Symptoms"
                      placeholder="Describe your current medical condition..."
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      required
                    />
                 </div>
              </div>

              <div className="flex gap-4">
                 <Button type="submit" className="flex-1 py-4">Transmit Request</Button>
                 <Button type="button" variant="ghost" onClick={() => setShowForm(false)} className="px-8">Cancel</Button>
              </div>
            </form>
          </Card>
        )}

        {/* 📋 APPOINTMENTS SECTION */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 px-1">
             <div className="w-1.5 h-6 bg-green-500 rounded-full"></div>
             <h3 className="text-xl font-black text-white uppercase tracking-wider">Clinical History</h3>
          </div>

          {appointments.length === 0 ? (
            <Card className="p-24 text-center border-dashed">
              <div className="text-5xl mb-6 opacity-20">📅</div>
              <p className="text-gray-500 font-medium text-lg italic">Your clinical timeline is currently empty.</p>
              <p className="text-gray-400 text-sm mt-1">Submit your first request above to begin.</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {appointments.slice().reverse().map((appt) => (
                <Card
                  key={appt._id}
                  className="group hover:border-gray-700/50"
                  noPadding
                >
                  <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    {/* INFO BLOCK */}
                    <div className="flex-1 flex gap-6">
                       <div className={`w-16 h-16 rounded-3xl flex items-center justify-center text-2xl shadow-inner transition-all group-hover:scale-110 ${
                         appt.status === "completed" ? "bg-green-500/10 text-green-400" :
                         appt.status === "confirmed" ? "bg-blue-500/10 text-blue-400" :
                         appt.status === "rejected" ? "bg-red-500/10 text-red-400" : "bg-yellow-500/10 text-yellow-400"
                       }`}>
                          {appt.status === "completed" ? "📂" : "🕙"}
                       </div>
                       
                       <div>
                          <div className="flex items-center gap-4 mb-2">
                             <h4 className="font-black text-2xl tracking-tight text-white uppercase">
                                {appt.doctor ? `Dr. ${appt.doctor.user?.name}` : "Pending Practitioner"}
                             </h4>
                             <Badge variant={getStatusVariant(appt.status)}>{getStatusLabel(appt.status)}</Badge>
                          </div>
                          
                          <div className="flex flex-wrap gap-x-6 gap-y-2">
                             <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                <span className="text-green-500">DEPT</span>
                                <span className="text-gray-400">{appt.doctor?.department || "General Health"}</span>
                             </div>
                             <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                <span className="text-green-500">DATE</span>
                                <span className="text-gray-400">{appt.date ? new Date(appt.date).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' }) : "TBD"}</span>
                             </div>
                             {appt.time && (
                               <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                  <span className="text-green-500">TIME</span>
                                  <span className="text-gray-400">{appt.time}</span>
                               </div>
                             )}
                          </div>
                       </div>
                    </div>

                    {/* ACTION BLOCK */}
                    <div className="w-full md:w-auto">
                       {appt.status === "completed" ? (
                          <div className="flex items-center gap-4">
                             <Button 
                               onClick={() => navigate(`/patient/appointment/${appt._id}`)}
                               className="w-full md:w-auto px-8 py-3.5 text-[10px] uppercase tracking-widest"
                               variant={appt.reports?.length > 0 ? "primary" : "secondary"}
                               icon="🔍"
                             >
                               {appt.reports?.length > 0 ? "Diagnostics Ready" : "Review Notes"}
                             </Button>
                             {appt.tests?.length > 0 && (!appt.reports || appt.reports.length === 0) && (
                               <div className="hidden lg:flex items-center gap-2 text-[9px] font-black text-yellow-500/50 uppercase tracking-[0.2em] whitespace-nowrap">
                                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse"></span>
                                  Labs Pending
                               </div>
                             )}
                          </div>
                       ) : (
                          <div className="bg-[#0b1220]/50 px-6 py-3 rounded-2xl border border-gray-800/50 text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2 italic">
                             <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                             Action will be available post-consultation
                          </div>
                       )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>

      </div>
    </MainLayout>
  );
}


export default PatientDashboard;