import { useState, useEffect } from "react";
import api from "../api/axios";
import StaffLayout from "../components/layouts/StaffLayout";
import { Card, Button, Input, Badge } from "../components/ui";

function LabDashboard() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportNames, setReportNames] = useState({});

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/lab");
      setTests(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/lab/${id}/status`, { status });
      fetchTests();
    } catch (err) {
      console.error(err);
    }
  };

  const uploadReport = async (id) => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";

    fileInput.onchange = async () => {
      const file = fileInput.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("report", file);
      formData.append("name", reportNames[id] || "Lab Report");

      try {
        await api.post(`/lab/${id}/report`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setReportNames(prev => ({ ...prev, [id]: "" }));
        fetchTests();
      } catch (err) {
        console.error(err);
        alert("Upload failed");
      }
    };

    fileInput.click();
  };

  const activeTests = tests.filter(t => t.status === "completed" && t.tests?.length > 0);

  return (
    <StaffLayout roleName="Laboratory">
      <div className="animate-in fade-in duration-500">
        <header className="mb-12">
          <h2 className="text-4xl font-black mb-2">Diagnostic <span className="text-green-400">Hub</span></h2>
          <p className="text-gray-500 font-medium italic">"Precision diagnostics, reliable clinical results."</p>
        </header>

        {loading ? (
          <div className="text-center py-24 font-black text-gray-500 uppercase tracking-widest animate-pulse">
            Processing Laboratory Logs...
          </div>
        ) : activeTests.length === 0 ? (
          <Card className="p-20 text-center shadow-2xl">
             <div className="text-5xl mb-6 opacity-30">🧪</div>
             <p className="text-gray-400 text-xl font-medium mb-2">No pending diagnostics.</p>
             <p className="text-gray-500 text-sm">Laboratory systems are currently synchronized.</p>
          </Card>
        ) : (
          <div className="space-y-8">
            {activeTests.map((t) => (
              <Card
                key={t._id}
                className="group border-gray-800/50 hover:border-gray-700 shadow-xl"
              >
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-green-500/10 rounded-3xl flex items-center justify-center text-green-400 font-black text-2xl group-hover:bg-green-500 group-hover:text-[#0b1220] transition-all">
                        {t.patient?.name?.charAt(0) || "P"}
                      </div>
                      <div>
                        <p className="font-black text-2xl tracking-tight text-white">{t.patient?.name}</p>
                        <Badge variant="neutral">ID: {t._id.slice(-6).toUpperCase()}</Badge>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {t.tests?.map((test, idx) => (
                        <Badge key={idx} variant="info">{test}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="w-full lg:w-auto">
                    {(!t.testStatus || t.testStatus === "pending") && (
                      <Button
                        onClick={() => updateStatus(t._id, "in-progress")}
                        className="w-full lg:px-12 py-5 text-xs uppercase tracking-widest"
                        variant="warning"
                      >
                        Initiate Processing
                      </Button>
                    )}

                    {t.testStatus === "in-progress" && (
                      <div className="flex flex-col gap-4 w-full lg:w-[400px]">
                         <div className="flex gap-3">
                           <Input 
                             placeholder="Report Name (e.g. Blood Test)"
                             value={reportNames[t._id] || ""}
                             onChange={(e) => setReportNames({...reportNames, [t._id]: e.target.value})}
                           />
                           <Button
                             onClick={() => uploadReport(t._id)}
                             className="px-8"
                             icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>}
                           >
                             Upload
                           </Button>
                         </div>
                         <Button
                            variant="secondary"
                            onClick={() => updateStatus(t._id, "completed")}
                            className="w-full text-[10px] uppercase tracking-[0.2em]"
                         >
                            Finalise Case
                         </Button>
                      </div>
                    )}

                    {t.testStatus === "completed" && <Badge variant="success" className="px-10 py-3">Finalised & Recorded</Badge>}
                  </div>
                </div>

                {t.reports?.length > 0 && (
                  <div className="pt-8 border-t border-gray-800/50">
                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-6">Generated Reports ({t.reports.length})</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                       {t.reports.map((report, idx) => (
                         <div key={idx} className="bg-[#0b1220] p-5 rounded-3xl border border-gray-800 flex justify-between items-center group/report hover:border-gray-600 transition-all">
                            <div>
                               <p className="text-sm font-bold text-gray-200">{report.name}</p>
                               <p className="text-[10px] text-gray-500 mt-0.5">{new Date(report.uploadedAt).toLocaleString()}</p>
                            </div>
                            <Button
                              variant="ghost"
                              onClick={() => window.open(`http://localhost:5000/${report.url}`, "_blank")}
                              className="w-10 h-10 p-0 rounded-xl"
                              icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>}
                            />
                         </div>
                       ))}
                       {t.testStatus === "completed" && (
                         <button 
                           onClick={() => updateStatus(t._id, "in-progress")}
                           className="border-2 border-dashed border-gray-800 rounded-3xl flex flex-col items-center justify-center py-5 text-gray-500 hover:text-green-400 hover:border-green-500/30 transition-all group/add"
                         >
                            <span className="text-xl font-bold group-hover/add:scale-125 transition-transform">+</span>
                            <span className="text-[10px] font-black uppercase tracking-widest mt-1">Add Report</span>
                         </button>
                       )}
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </StaffLayout>
  );
}



export default LabDashboard;