import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import DoctorLayout from "../components/layouts/DoctorLayout";
import { Card, Button, Input, Badge } from "../components/ui";

function Consult() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [appointment, setAppointment] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);

  const [form, setForm] = useState({
    diagnosis: "",
    code: "",
    medicines: "",
    tests: "",
    notes: "",
    nextVisitDate: ""
  });

  useEffect(() => {
    fetchAppointment();
  }, []);

  // 🔍 Search Illnesses (Debounced-ish)
  useEffect(() => {
    if (searchTerm.length > 1 && searchTerm !== form.diagnosis) {
      const delayDebounceFn = setTimeout(() => {
        fetchIllnesses();
      }, 300);
      return () => clearTimeout(delayDebounceFn);
    } else {
      setResults([]);
    }
  }, [searchTerm]);

  const fetchAppointment = async () => {
    try {
      const { data } = await api.get(`/doctor/appointments/${id}`);
      setAppointment(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchIllnesses = async () => {
    try {
      const { data } = await api.get(`/illness?q=${searchTerm}`);
      setResults(data);
    } catch (err) {
      console.error("Error searching illnesses", err);
    }
  };

  const handleSubmit = async () => {
    if (!form.diagnosis || !form.code) {
      return alert("Please select a diagnosis from the list");
    }

    try {
      await api.put(`/doctor/consult/${id}`, {
        ...form,
        medicines: form.medicines ? form.medicines.split(",").map(m => m.trim()) : [],
        tests: form.tests ? form.tests.split(",").map(t => t.trim()) : []
      });

      alert("Consultation completed ✅");
      navigate("/doctor");

    } catch (err) {
      console.error(err);
      alert("Error submitting consultation");
    }
  };

  if (!appointment) return null;

  return (
    <DoctorLayout>
      <div className="animate-in fade-in duration-500 max-w-4xl mx-auto space-y-12">
        
        <header>
           <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Active Clinical Session</p>
           <h2 className="text-5xl font-black tracking-tight text-white">Patient <span className="text-green-400">Consultation</span></h2>
           <div className="flex items-center gap-4 mt-4">
              <Badge variant="info" className="px-4 py-1.5 uppercase font-black text-[9px]">ID: {appointment._id.toUpperCase().slice(-8)}</Badge>
              <span className="text-gray-500 font-medium">|</span>
              <span className="text-gray-400 font-bold">Patient: <span className="text-white">{appointment.patient?.name}</span></span>
           </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* LEFT: REASON & CONTEXT */}
           <div className="lg:col-span-1 space-y-6">
              <Card className="bg-[#0b1220]/50 border-gray-800/50 shadow-inner">
                 <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-4 block">Visit Manifest</p>
                 <p className="text-white font-medium italic leading-relaxed">"{appointment.reason || "Routine medical examination and vitals check."}"</p>
                 <div className="mt-8 pt-6 border-t border-gray-800/50">
                    <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-2 block">Scheduling</p>
                    <p className="text-white font-black">{new Date(appointment.date).toDateString()}</p>
                    <p className="text-green-500 font-bold text-xs mt-1 uppercase tracking-widest">{appointment.time}</p>
                 </div>
              </Card>
              
              <Button 
                variant="ghost" 
                onClick={() => navigate("/doctor")} 
                className="w-full text-[10px] uppercase tracking-widest"
                icon="←"
              >
                Abort Consultation
              </Button>
           </div>

           {/* RIGHT: CONSULTATION FORM */}
           <Card className="lg:col-span-2 shadow-2xl border-green-500/10 space-y-10">
              <div className="flex items-center gap-3">
                 <div className="w-1.5 h-6 bg-green-500 rounded-full"></div>
                 <h3 className="text-xl font-black text-white uppercase tracking-wider">Clinical Assessment</h3>
              </div>

              <div className="space-y-8">
                 {/* 🔍 ILLNESS SEARCH */}
                 <div className="relative">
                   <Input
                     label="ICD-10 Diagnostic Search"
                     placeholder="Type illness name (e.g. Hypertension)"
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                   />
                   {results.length > 0 && (
                     <div className="absolute z-50 w-full bg-[#0f172a] border border-gray-800 rounded-2xl mt-2 shadow-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                       {results.map((r) => (
                         <div
                           key={r.code}
                           className="p-5 hover:bg-green-500/10 hover:text-green-400 cursor-pointer border-b border-gray-800/50 last:border-none flex justify-between items-center group"
                           onClick={() => {
                             setForm({ ...form, diagnosis: r.name, code: r.code });
                             setSearchTerm(r.name);
                             setResults([]);
                           }}
                         >
                           <span className="font-bold">{r.name}</span>
                           <span className="text-[10px] font-mono bg-gray-800 px-3 py-1 rounded-lg group-hover:bg-green-500 group-hover:text-black transition-colors">{r.code}</span>
                         </div>
                       ))}
                     </div>
                   )}
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Final Diagnosis"
                      value={form.diagnosis}
                      readOnly
                      placeholder="Select from search results"
                      className="bg-gray-800/10"
                    />
                    <Input
                      label="ICD Code"
                      value={form.code}
                      readOnly
                      placeholder="---"
                      className="bg-gray-800/10 font-mono"
                    />
                 </div>

                 <div className="space-y-6">
                   <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block px-1">Pharmaceutical Prescription</label>
                      <textarea
                        placeholder="Paracetamol 500mg, Amoxicillin (comma separated)..."
                        className="w-full bg-[#0b1220] border border-gray-800 p-4 rounded-2xl text-sm font-bold text-white focus:border-green-500 transition-all outline-none min-h-[100px]"
                        value={form.medicines}
                        onChange={(e) => setForm({ ...form, medicines: e.target.value })}
                      />
                   </div>

                   <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block px-1">Diagnostic Laboratory Requests</label>
                      <textarea
                        placeholder="CBC, Liver Function Test, Lipid Profile (comma separated)..."
                        className="w-full bg-[#0b1220] border border-gray-800 p-4 rounded-2xl text-sm font-bold text-white focus:border-green-500 transition-all outline-none min-h-[100px]"
                        value={form.tests}
                        onChange={(e) => setForm({ ...form, tests: e.target.value })}
                      />
                   </div>

                   <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block px-1">Clinical Remarks & Directions</label>
                      <textarea
                        placeholder="Dietary instructions, rest periods, specific precautions..."
                        className="w-full bg-[#0b1220] border border-gray-800 p-4 rounded-2xl text-sm font-bold text-white focus:border-green-500 transition-all outline-none min-h-[120px]"
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      />
                   </div>

                   <Input
                    label="Scheduled Follow-up Date"
                    type="date"
                    value={form.nextVisitDate}
                    onChange={(e) => setForm({ ...form, nextVisitDate: e.target.value })}
                   />
                 </div>

                 <div className="pt-8 border-t border-gray-800/50">
                    <Button 
                      onClick={handleSubmit} 
                      className="w-full py-5 text-xs uppercase tracking-[0.3em]"
                      icon="✅"
                    >
                      Finalize & Sign Consultation
                    </Button>
                 </div>
              </div>
           </Card>
        </div>
      </div>
    </DoctorLayout>
  );
}


export default Consult;