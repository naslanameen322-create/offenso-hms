import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import DoctorLayout from "../components/layouts/DoctorLayout";
import { Card, Button, Badge } from "../components/ui";

function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/doctor/appointments");
      setAppointments(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const confirmed = appointments.filter(a => a.status === "confirmed");

  return (
    <DoctorLayout>
      <div className="animate-in fade-in duration-500">
        
        <header className="mb-12">
           <h2 className="text-4xl font-black mb-2">Patient <span className="text-green-400">Queue</span></h2>
           <p className="text-gray-500 font-medium italic">"Precision in diagnosis, excellence in care."</p>
        </header>

        {loading ? (
          <div className="text-center py-24">
             <div className="animate-pulse font-black text-gray-500 uppercase tracking-widest flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                Syncing Medical Records...
             </div>
          </div>
        ) : confirmed.length === 0 ? (
          <Card className="p-20 text-center shadow-2xl">
             <div className="text-5xl mb-6 opacity-30">🧘‍♂️</div>
             <p className="text-gray-400 text-xl font-medium mb-2">The queue is currently empty.</p>
             <p className="text-gray-500 text-sm">New patients assigned by the OP will appear here.</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {confirmed.map((appt) => (
              <Card
                key={appt._id}
                className="group border-gray-800/50 hover:border-green-500/30"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                  <div className="flex-1 flex gap-6">
                    <div className="w-16 h-16 bg-green-500/10 rounded-3xl flex items-center justify-center text-green-400 text-2xl font-black transition-all group-hover:bg-green-500 group-hover:text-[#0b1220]">
                      {appt.patient?.name?.charAt(0) || "P"}
                    </div>
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                          <p className="font-black text-2xl tracking-tight text-white">
                            {appt.patient?.name}
                          </p>
                          <Badge variant="info">{appt.time || "Scheduled"}</Badge>
                        </div>
                        
                        <p className="text-gray-400 font-medium max-w-lg line-clamp-1 italic">
                          "{appt.reason || "General checkup requested."}"
                        </p>

                        <div className="flex items-center gap-4 mt-4">
                          <Badge variant="neutral">ID: {appt._id.slice(-6).toUpperCase()}</Badge>
                          <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest flex items-center gap-2">
                            <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                            {new Date(appt.date).toLocaleDateString()}
                          </span>
                        </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => navigate(`/doctor/consult/${appt._id}`)}
                    className="w-full md:w-auto px-10 py-4 uppercase tracking-widest text-xs"
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" /></svg>}
                  >
                    Consult Patient
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DoctorLayout>
  );
}



export default DoctorDashboard;