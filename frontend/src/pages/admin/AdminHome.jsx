import { useState, useEffect } from "react";
import api from "../../api/axios";
import { Card, Badge } from "../../components/ui";

function AdminHome() {
  const [stats, setStats] = useState({});
  const [trends, setTrends] = useState([]);
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [drillDownPatients, setDrillDownPatients] = useState([]);
  const [loadingDrillDown, setLoadingDrillDown] = useState(false);

  useEffect(() => {
    fetchStats();
    fetchAnalytics();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get("/admin/stats");
      setStats(data);
    } catch (err) { console.error(err); }
  };

  const fetchAnalytics = async () => {
    try {
      const { data } = await api.get("/admin/analytics");
      setTrends(data);
    } catch (err) { console.error(err); }
  };

  const fetchPatientsByDisease = async (code, diagnosis) => {
    try {
      setLoadingDrillDown(true);
      setSelectedDisease({ code, diagnosis });
      const { data } = await api.get(`/admin/patients-by-disease?code=${code}`);
      setDrillDownPatients(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDrillDown(false);
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      
      <header>
        <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Institutional Administration</p>
        <h2 className="text-5xl font-black tracking-tight text-white">System <span className="text-green-400">Overview</span></h2>
        <p className="text-gray-500 font-medium mt-2">Core metrics and real-time operational analytics.</p>
      </header>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {[
          { label: "Total Patients", value: stats.totalPatients, color: "text-blue-400", bg: "bg-blue-400/5" },
          { label: "Active Doctors", value: stats.totalDoctors, color: "text-purple-400", bg: "bg-purple-400/5" },
          { label: "Appointments", value: stats.totalAppointments, color: "text-green-400", bg: "bg-green-400/5" },
          { label: "Lab Tasks", value: stats.pendingTests, color: "text-yellow-400", bg: "bg-yellow-400/5" },
          { label: "Pharmacy Tasks", value: stats.pendingMedicines, color: "text-red-400", bg: "bg-red-400/5" },
        ].map((item, i) => (
          <Card key={i} className={`border-gray-800/50 hover:scale-[1.05] ${item.bg}`}>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-3">{item.label}</p>
            <p className={`text-5xl font-black tracking-tighter ${item.color}`}>
              {item.value || 0}
            </p>
          </Card>
        ))}
      </div>

      {/* QUICK PREVIEW TRENDS WITH DRILL-DOWN */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT: TRENDS LIST */}
        <Card className="lg:col-span-1 shadow-2xl h-fit border-green-500/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1.5 h-6 bg-green-500 rounded-full"></div>
            <h2 className="text-xl font-black text-white uppercase tracking-wider">Top Diagnoses</h2>
          </div>
          
          {trends.length === 0 ? (
            <div className="text-center py-10 text-gray-500 italic font-medium">Synchronizing diagnostic data...</div>
          ) : (
            <div className="space-y-3">
              {trends.slice(0, 8).map((t, idx) => (
                <div 
                  key={idx} 
                  onClick={() => fetchPatientsByDisease(t.code, t.diagnosis)}
                  className={`p-5 rounded-3xl border transition-all cursor-pointer group flex justify-between items-center ${
                    selectedDisease?.code === t.code 
                    ? "bg-green-500/10 border-green-500/30 shadow-lg" 
                    : "bg-[#0b1220]/50 border-gray-800/50 hover:bg-[#1e293b]/50 hover:border-gray-700"
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-black truncate transition-colors ${selectedDisease?.code === t.code ? "text-green-400" : "text-gray-200 group-hover:text-green-400"}`}>
                      {t.diagnosis}
                    </p>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1 opacity-60">{t.code}</p>
                  </div>
                  <div className="ml-4">
                    <Badge variant={selectedDisease?.code === t.code ? "success" : "neutral"} className="px-4 py-1 text-xs">
                      {t.count}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* RIGHT: DRILL-DOWN PATIENTS */}
        <Card className="lg:col-span-2 shadow-2xl min-h-[500px] border-blue-500/10">
          {!selectedDisease ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-6 opacity-40">
               <div className="w-24 h-24 bg-gray-800/30 rounded-full flex items-center justify-center text-4xl">🔎</div>
               <p className="font-black uppercase tracking-[0.2em] text-[10px]">Select a diagnostic category to inspect patient records</p>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-right-6 duration-500">
              <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 pb-6 border-b border-gray-800/50 gap-4">
                <div>
                  <h3 className="text-3xl font-black text-white tracking-tight">
                    Patient <span className="text-green-400">Records</span>
                  </h3>
                  <p className="text-xs text-gray-500 font-black mt-1 uppercase tracking-widest flex items-center gap-2">
                     Category: <span className="text-gray-300">{selectedDisease.diagnosis}</span>
                     <span className="text-gray-700">|</span>
                     Code: <span className="text-gray-300">{selectedDisease.code}</span>
                  </p>
                </div>
                <Badge variant="success" className="px-6 py-2.5">{drillDownPatients.length} Active Cases</Badge>
              </header>

              {loadingDrillDown ? (
                <div className="text-center py-24 font-black text-gray-600 uppercase tracking-widest animate-pulse">Retrieving encrypted medical data...</div>
              ) : drillDownPatients.length === 0 ? (
                <div className="text-center py-24 text-gray-500 italic font-medium">No verified patients found for this diagnostic code.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar">
                  {drillDownPatients.map((app, idx) => (
                    <div key={idx} className="bg-[#0b1220] p-6 rounded-[2rem] border border-gray-800/50 hover:border-gray-700 transition-all group/patient">
                       <div className="flex justify-between items-start mb-4">
                          <p className="font-black text-xl text-white group-hover/patient:text-green-400 transition-colors">{app.patient?.name}</p>
                          <Badge variant="neutral" className="text-[9px]">Record Active</Badge>
                       </div>
                       <div className="space-y-2">
                         <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                            <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                            {app.patient?.email}
                         </div>
                         <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                            <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                            Practitioner: <span className="text-gray-300 font-bold ml-1">Dr. {app.doctor?.user?.name || "Unassigned"}</span>
                         </div>
                         <div className="flex items-center gap-2 text-[10px] font-black text-gray-600 uppercase tracking-widest pt-2">
                            <span className="w-1.5 h-1.5 bg-green-500/20 rounded-full"></span>
                            Last Consulted: {new Date(app.consultedAt || app.updatedAt).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })}
                         </div>
                       </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </Card>

      </div>
    </div>
  );
}



export default AdminHome;
