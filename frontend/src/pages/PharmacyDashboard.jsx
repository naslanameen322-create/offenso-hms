import { useState, useEffect } from "react";
import api from "../api/axios";
import StaffLayout from "../components/layouts/StaffLayout";
import { Card, Button, Badge } from "../components/ui";

function PharmacyDashboard() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/pharmacy");
      setPrescriptions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markDispensed = async (id) => {
    try {
      await api.put(`/pharmacy/${id}/dispense`);
      fetchPrescriptions();
    } catch (err) {
      console.error(err);
      alert("Action failed");
    }
  };

  const pendingPrescriptions = prescriptions.filter(p => 
    p.status === "completed" && 
    p.medicines?.length > 0 && 
    (p.medicineStatus === "pending" || !p.medicineStatus)
  );

  return (
    <StaffLayout roleName="Pharmacy">
      <div className="animate-in fade-in duration-500">
        <header className="mb-12">
           <h2 className="text-4xl font-black mb-2">Prescription <span className="text-green-400">Queue</span></h2>
           <p className="text-gray-500 font-medium italic">"Ensuring precision and safety in medication dispensing."</p>
        </header>

        {loading ? (
          <div className="text-center py-24 font-black text-gray-500 uppercase tracking-widest animate-pulse">
            Processing Pharmacy Logs...
          </div>
        ) : pendingPrescriptions.length === 0 ? (
          <Card className="p-20 text-center shadow-2xl">
             <div className="text-5xl mb-6 opacity-30">📦</div>
             <p className="text-gray-400 text-xl font-medium mb-2">No pending prescriptions.</p>
             <p className="text-gray-500 text-sm">All medication orders have been fulfilled.</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {pendingPrescriptions.map((p) => (
              <Card
                key={p._id}
                className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 transition-all hover:border-gray-700 shadow-xl group"
              >
                {/* 📝 PATIENT & MEDICINE INFO */}
                <div className="flex-1">
                   <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400 text-2xl font-black group-hover:bg-green-500 group-hover:text-[#0b1220] transition-all">
                        {p.patient?.name?.charAt(0) || "P"}
                      </div>
                      <div>
                         <div className="flex items-center gap-3">
                           <p className="text-2xl font-black tracking-tight text-white">{p.patient?.name}</p>
                           <Badge variant="neutral">ID: {p._id.slice(-6).toUpperCase()}</Badge>
                         </div>
                         <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">
                           Assigned by Dr. {p.doctor?.name || "Medical Practitioner"}
                         </p>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#0b1220] p-6 rounded-3xl border border-gray-800/50">
                         <p className="text-[10px] text-gray-500 uppercase font-black tracking-[0.1em] mb-3">Prescribed Items</p>
                         <div className="flex flex-wrap gap-2">
                           {p.medicines?.map((med, idx) => (
                             <Badge key={idx} variant="success">{med}</Badge>
                           ))}
                         </div>
                      </div>
                      
                      <div className="bg-[#0b1220] p-6 rounded-3xl border border-gray-800/50 flex flex-col justify-center">
                         <p className="text-[10px] text-gray-500 uppercase font-black tracking-[0.1em] mb-1">Prescription Date</p>
                         <p className="text-lg font-black text-gray-300">
                           {new Date(p.consultedAt || p.date).toLocaleDateString("en-US", { month: 'long', day: 'numeric', year: 'numeric' })}
                         </p>
                      </div>
                   </div>
                </div>

                {/* ⚙️ ACTION */}
                <div className="w-full lg:w-auto">
                  <Button
                    onClick={() => markDispensed(p._id)}
                    className="w-full lg:px-12 py-5 uppercase tracking-widest text-xs"
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>}
                  >
                    Confirm Dispensing
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </StaffLayout>
  );
}


export default PharmacyDashboard;