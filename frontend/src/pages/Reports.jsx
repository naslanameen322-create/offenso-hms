import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import MainLayout from "../components/layouts/MainLayout";
import { Card, Button, Badge } from "../components/ui";

function Reports() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const { data } = await api.get("/patient/reports");
      setReports(data);
    } catch {
      setReports([]);
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case "completed": return "success";
      case "in-progress": return "warning";
      default: return "neutral";
    }
  };

  return (
    <MainLayout>
      <div className="animate-in fade-in duration-500 max-w-4xl mx-auto space-y-12">
        
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
           <div>
              <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Medical Archives</p>
              <h2 className="text-5xl font-black tracking-tight text-white">Diagnostic <span className="text-green-400">Reports</span></h2>
              <p className="text-gray-500 mt-2 font-medium">Access your laboratory results and medical findings.</p>
           </div>
           <div className="flex gap-3">
              <Button variant="secondary" onClick={() => navigate("/patient/profile")} icon="👤">Return to Profile</Button>
           </div>
        </header>

        <section className="space-y-6">
          <div className="flex items-center gap-3 px-1">
             <div className="w-1.5 h-6 bg-green-500 rounded-full"></div>
             <h3 className="text-xl font-black text-white uppercase tracking-wider">Historical Records</h3>
          </div>

          {reports.length === 0 ? (
            <Card className="p-24 text-center border-dashed opacity-50">
              <div className="text-5xl mb-6 opacity-20">📊</div>
              <p className="text-gray-500 font-black uppercase tracking-[0.2em] text-[10px]">No verified reports found in clinical archive</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {reports.map((r) => (
                <Card
                  key={r._id}
                  className="group hover:border-gray-700/50 transition-all shadow-xl"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div className="flex-1 flex gap-6">
                       <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400 text-2xl group-hover:bg-green-500 group-hover:text-[#0b1220] transition-all">
                          📄
                       </div>
                       <div>
                          <div className="flex items-center gap-3 mb-2">
                             <h4 className="font-black text-xl text-white tracking-tight">{r.tests?.join(", ") || "Diagnostic Test"}</h4>
                             <Badge variant={getStatusVariant(r.testStatus)}>{r.testStatus || "pending"}</Badge>
                          </div>
                          <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                             <span className="text-green-500">ISSUED</span>
                             <span>{new Date(r.date).toLocaleDateString("en-US", { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                          </div>
                       </div>
                    </div>

                    <div className="w-full md:w-auto">
                      {r.reportUrl ? (
                        <Button
                          onClick={() => window.open(`http://localhost:5000/${r.reportUrl}`, "_blank")}
                          className="w-full md:w-auto px-8 py-3.5 text-[10px] uppercase tracking-widest"
                          variant="primary"
                          icon="👁️"
                        >
                          View Result
                        </Button>
                      ) : (
                        <div className="bg-[#0b1220]/50 px-6 py-3 rounded-2xl border border-gray-800/50 text-[9px] font-black text-gray-600 uppercase tracking-[0.2em] italic flex items-center gap-2">
                           <span className="w-1 h-1 bg-yellow-500 rounded-full animate-pulse"></span>
                           Processing Diagnostics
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


export default Reports;