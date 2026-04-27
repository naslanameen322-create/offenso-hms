import { useEffect, useState } from "react";
import api from "../api/axios";
import StaffLayout from "../components/layouts/StaffLayout";
import { Card, Button, Input, Badge } from "../components/ui";

const ReceptionDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState({});
  const [dateTime, setDateTime] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [appRes, docRes] = await Promise.all([
        api.get("/appointments/op/appointments"),
        api.get("/doctor")
      ]);
      setAppointments(appRes.data);
      setDoctors(docRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (id) => {
    const doctorId = selectedDoctor[id];
    const date = dateTime[id]?.date;
    const time = dateTime[id]?.time;

    if (!doctorId || !date || !time) {
      alert("Please assign a doctor, date, and time slot.");
      return;
    }

    try {
      await api.put(`/appointments/op/accept/${id}`, {
        doctorId,
        date,
        time,
      });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm("Are you sure you want to reject this appointment?")) return;
    try {
      await api.put(`/appointments/op/reject/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <StaffLayout roleName="Reception">
      <div className="animate-in fade-in duration-500">
        <header className="mb-12">
           <h2 className="text-4xl font-black mb-2">Appointment <span className="text-green-400">Requests</span></h2>
           <p className="text-gray-500 font-medium italic">"Efficient scheduling for timely medical attention."</p>
        </header>

        {loading ? (
          <div className="text-center py-24 font-black text-gray-500 uppercase tracking-widest animate-pulse">
            Syncing Hospital Records...
          </div>
        ) : appointments.length === 0 ? (
          <Card className="p-20 text-center shadow-2xl">
             <div className="text-5xl mb-6 opacity-30">✅</div>
             <p className="text-gray-400 text-xl font-medium mb-2">No pending requests.</p>
             <p className="text-gray-500 text-sm">You have cleared all appointment requests for now.</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {appointments.map((a) => (
              <Card
                key={a._id}
                className="flex flex-col lg:flex-row gap-8 transition-all hover:border-gray-700 group"
              >
                {/* 📝 PATIENT INFO */}
                <div className="flex-1">
                   <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 text-2xl font-black">
                        {a.patient?.name?.charAt(0) || "P"}
                      </div>
                      <div>
                         <p className="text-2xl font-black tracking-tight text-white">{a.patient?.name}</p>
                         <Badge variant="info">New Request</Badge>
                      </div>
                   </div>
                   <div className="bg-[#0b1220] p-6 rounded-2xl border border-gray-800/50 italic text-gray-400 text-sm">
                      "{a.reason || "General consultation requested."}"
                   </div>
                </div>

                {/* ⚙️ ASSIGNMENT FORM */}
                <div className="lg:w-[450px] space-y-5 pt-6 lg:pt-0 lg:border-l lg:border-gray-800 lg:pl-8 flex flex-col justify-center">
                   <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block px-1">Assign Doctor</label>
                        <select
                          className="w-full bg-[#0b1220] border border-gray-800 p-4 rounded-2xl text-sm font-bold text-white focus:border-green-500 transition-all outline-none"
                          onChange={(e) => setSelectedDoctor({ ...selectedDoctor, [a._id]: e.target.value })}
                        >
                          <option value="">Choose Practitioner</option>
                          {doctors.map((doc) => (
                            <option key={doc._id} value={doc._id} disabled={doc.status === "on_leave"}>
                              {doc.name} ({doc.department}) {doc.status === "on_leave" ? "— ⚪ On Leave" : ""}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="Preferred Date"
                          type="date"
                          onChange={(e) => setDateTime({ ...dateTime, [a._id]: { ...dateTime[a._id], date: e.target.value } })}
                        />
                        <Input
                          label="Time Slot"
                          type="time"
                          onChange={(e) => setDateTime({ ...dateTime, [a._id]: { ...dateTime[a._id], time: e.target.value } })}
                        />
                      </div>
                   </div>

                   <div className="flex gap-3 pt-2">
                      <Button
                        onClick={() => handleAccept(a._id)}
                        className="flex-1 py-4 text-xs uppercase tracking-widest"
                      >
                        Confirm Appointment
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => handleReject(a._id)}
                        className="px-6 py-4"
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>}
                      />
                   </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </StaffLayout>
  );
};


export default ReceptionDashboard;