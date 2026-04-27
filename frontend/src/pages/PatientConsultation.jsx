import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import MainLayout from "../components/layouts/MainLayout";
import { Card, Button, Badge } from "../components/ui";

function PatientConsultation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConsultation();
  }, [id]);

  const fetchConsultation = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/appointments/${id}`);
      setAppointment(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b1220] text-white flex items-center justify-center">
        <p className="animate-pulse font-black text-gray-600 uppercase tracking-[0.3em] text-xs text-center px-6">
          Decrypting secure clinical records<br/><span className="text-[10px] opacity-50 mt-2 block">Protocol: HMS-v4-SECURE</span>
        </p>
      </div>
    );
  }

  if (!appointment) {
    return (
      <MainLayout>
        <Card className="max-w-2xl mx-auto p-20 text-center border-red-500/20 shadow-2xl">
          <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 text-4xl mb-8 mx-auto">⚠️</div>
          <h2 className="text-4xl font-black text-white mb-4">Record <span className="text-red-500">Not Found</span></h2>
          <p className="text-gray-500 font-medium mb-10">We couldn't locate the clinical summary for this interaction. The record might be archived or restricted.</p>
          <Button onClick={() => navigate("/patient")} variant="primary" className="px-10 py-4 uppercase tracking-widest text-xs">
            Return to Dashboard
          </Button>
        </Card>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="animate-in fade-in duration-700 max-w-5xl mx-auto space-y-12 pb-20">
        
        {/* 🔙 BACK ACTION */}
        <button 
          onClick={() => navigate("/patient")}
          className="group flex items-center gap-3 text-gray-500 hover:text-green-400 transition-all font-black uppercase tracking-[0.3em] text-[9px] px-1"
        >
          <span className="w-8 h-8 bg-gray-800/50 rounded-full flex items-center justify-center group-hover:bg-green-500/10 transition-all">←</span>
          Return to Portal
        </button>

        <Card className="shadow-2xl border-gray-800/50" noPadding>
          {/* HEADER SECTION */}
          <header className="p-8 md:p-12 border-b border-gray-800/50 bg-green-500/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                 <Badge variant="success" className="px-4 py-1.5 uppercase text-[9px]">Verified Outcome</Badge>
                 <Badge variant="neutral" className="px-4 py-1.5 font-mono text-[9px] uppercase">REF: {appointment._id.toUpperCase().slice(-8)}</Badge>
              </div>
              <h1 className="text-5xl font-black text-white tracking-tighter leading-tight">
                Dr. {appointment.doctor?.user?.name || "Practitioner"}
              </h1>
              <p className="text-gray-500 mt-2 font-black uppercase tracking-[0.2em] text-[10px]">{appointment.doctor?.department || "General Medical Services"}</p>
            </div>
            
            <div className="bg-[#0b1220] p-8 rounded-[2.5rem] border border-gray-800/50 flex flex-col items-start md:items-end min-w-[240px] shadow-inner">
               <p className="text-[9px] text-gray-500 uppercase font-black tracking-[0.3em] mb-3">Encounter Timestamp</p>
               <p className="text-3xl font-black text-white tracking-tighter">{new Date(appointment.consultedAt || appointment.date).toLocaleDateString("en-US", { month: 'long', day: 'numeric', year: 'numeric' })}</p>
               <div className="flex items-center gap-2 text-green-400 font-black text-[10px] mt-2 uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  {appointment.time || "Scheduled Slot"}
               </div>
            </div>
          </header>

          <div className="p-8 md:p-12 space-y-16">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              {/* LEFT COLUMN: CLINICAL ASSESSMENT */}
              <div className="space-y-12">
                <section className="space-y-6">
                   <div className="flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-green-500 rounded-full"></div>
                      <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Clinical Assessment</h3>
                   </div>
                   <Card className="bg-[#0b1220]/50 border-gray-800/50 shadow-inner p-8">
                      <p className="text-3xl font-black text-white leading-[1.2] tracking-tight">
                        {appointment.status === "completed" 
                          ? (appointment.diagnosis || "Conclusion Pending")
                          : "Processing Consultation Data..."}
                      </p>
                   </Card>
                </section>

                <section className="space-y-6">
                   <div className="flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-gray-700 rounded-full"></div>
                      <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Practitioner Remarks</h3>
                   </div>
                   <div className="bg-[#0b1220]/30 p-8 rounded-[2rem] border border-gray-800/50 italic leading-relaxed text-gray-400 text-lg font-medium shadow-inner">
                      "{appointment.notes || "No additional lifestyle or dietary modifications were mandated during this session."}"
                   </div>
                </section>
              </div>

              {/* RIGHT COLUMN: INTERVENTIONS */}
              <div className="space-y-12">
                <section className="space-y-6">
                   <div className="flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-green-500 rounded-full"></div>
                      <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Active Prescription</h3>
                   </div>
                   {appointment.medicines?.length > 0 ? (
                     <div className="grid grid-cols-1 gap-3">
                       {appointment.medicines.map((med, idx) => (
                         <div key={idx} className="flex items-center justify-between bg-[#0b1220] p-6 rounded-2xl border border-gray-800/50 group hover:border-green-500/30 transition-all shadow-sm">
                            <div className="flex items-center gap-4">
                               <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-400 text-xl group-hover:bg-green-500 group-hover:text-[#0b1220] transition-all">💊</div>
                               <span className="font-black text-gray-200 text-lg">{med}</span>
                            </div>
                            <Badge variant="neutral" className="text-[8px]">ACTIVE</Badge>
                         </div>
                       ))}
                     </div>
                   ) : (
                     <p className="text-gray-600 font-black uppercase tracking-[0.1em] text-[10px] pl-2 italic">Null medication assigned.</p>
                   )}
                </section>

                <section className="space-y-6">
                   <div className="flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-blue-500 rounded-full"></div>
                      <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Diagnostic Requests</h3>
                   </div>
                   {appointment.tests?.length > 0 ? (
                     <div className="flex flex-wrap gap-3">
                       {appointment.tests.map((test, idx) => (
                         <Badge key={idx} variant="info" className="px-6 py-3 text-xs tracking-wider">
                           {test}
                         </Badge>
                       ))}
                     </div>
                   ) : (
                     <p className="text-gray-600 font-black uppercase tracking-[0.1em] text-[10px] pl-2 italic">No clinical tests mandated.</p>
                   )}
                </section>
              </div>
            </div>

            {/* 🧪 DIAGNOSTIC REPORTS SECTION */}
            <section className="space-y-8 pt-16 border-t border-gray-800/50">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-green-500 rounded-full"></div>
                    <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Diagnostic Reports</h3>
                  </div>
                  {appointment.reports?.length > 0 && <Badge variant="success" className="px-4 py-1.5">{appointment.reports.length} Verified Documents</Badge>}
               </div>

               {appointment.reports?.length > 0 ? (
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                   {appointment.reports.map((report, idx) => (
                     <Card key={idx} className="group hover:border-green-500 transition-all shadow-xl bg-[#0b1220]/50 border-gray-800/80">
                        <div className="flex justify-between items-start mb-6">
                           <div className="w-14 h-14 bg-green-500/10 text-green-400 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-green-500 group-hover:text-[#0b1220] transition-all">
                              📄
                           </div>
                           <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest">{new Date(report.uploadedAt).toLocaleDateString()}</p>
                        </div>
                        <div className="mb-8">
                           <p className="text-xl font-black text-white truncate mb-1">{report.name || "Laboratory Report"}</p>
                           <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest italic">Institutional Verified</p>
                        </div>
                        <Button 
                          onClick={() => window.open(report.url.startsWith("http") ? report.url : `http://localhost:5000/${report.url}`, "_blank")}
                          className="w-full py-4 text-[10px] uppercase tracking-[0.2em]"
                          variant="secondary"
                          icon="👁️"
                        >
                          Access Document
                        </Button>
                     </Card>
                   ))}
                 </div>
               ) : (
                 <Card className="p-16 border-dashed text-center opacity-50">
                    <p className="text-gray-500 font-black uppercase tracking-[0.2em] text-[10px]">No finalized reports found in clinical archive</p>
                 </Card>
               )}
            </section>

            {/* 📅 FOLLOW-UP SECTION */}
            {appointment.nextVisitDate && (
              <section className="bg-green-500 p-10 rounded-[4rem] flex flex-col md:flex-row justify-between items-center gap-10 shadow-3xl shadow-green-500/20 group hover:scale-[1.02] transition-all duration-500">
                <div className="flex items-center gap-8 text-center md:text-left">
                  <div className="w-20 h-20 bg-[#0b1220] rounded-[2rem] flex items-center justify-center text-3xl shadow-2xl transition-transform group-hover:rotate-12">
                     <span className="text-green-500 font-black">📅</span>
                  </div>
                  <div>
                    <h4 className="font-black text-[#0b1220] uppercase text-[10px] tracking-[0.4em] mb-2 opacity-50">Scheduled Follow-up</h4>
                    <p className="text-4xl font-black text-[#0b1220] tracking-tighter">{new Date(appointment.nextVisitDate).toLocaleDateString("en-US", { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                </div>
                <div className="bg-[#0b1220] px-8 py-5 rounded-2xl text-[10px] font-black text-green-400 uppercase tracking-[0.3em] shadow-xl border border-green-500/20">
                   Mark Calendar
                </div>
              </section>
            )}

          </div>

          <footer className="p-12 border-t border-gray-800/50 text-center bg-[#0b1220]/80">
             <div className="flex items-center justify-center gap-4 mb-6 opacity-40">
                <div className="h-px w-12 bg-gray-700"></div>
                <p className="text-gray-500 text-[9px] font-black uppercase tracking-[0.5em]">MedCore Health OS</p>
                <div className="h-px w-12 bg-gray-700"></div>
             </div>
             <p className="text-gray-600 text-[10px] font-medium max-w-2xl mx-auto leading-relaxed uppercase tracking-widest px-4">
               This is an authenticated medical summary transmitted over secure protocols. Unauthorized duplication or distribution is prohibited by clinical governance.
             </p>
          </footer>
        </Card>
      </div>
    </MainLayout>
  );
}


export default PatientConsultation;
