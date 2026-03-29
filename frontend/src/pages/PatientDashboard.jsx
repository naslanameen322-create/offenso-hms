import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function PatientDashboard() {
  const navigate = useNavigate(); // ✅ FIXED (inside component)

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [doctorId, setDoctorId] = useState("");

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  // 📄 Fetch appointments
  const fetchAppointments = async () => {
    try {
      const { data } = await api.get("/appointments");
      setAppointments(data);
    } catch (error) {
      console.error(error);
    }
  };

  // 👨‍⚕️ Fetch doctors (temporary)
  const fetchDoctors = async () => {
    try {
      const { data } = await api.get("/admin/doctors");
      setDoctors(data);
    } catch (error) {
      console.error(error);
    }
  };

  // 📅 Book appointment
  const handleBook = async (e) => {
    e.preventDefault();

    try {
      await api.post("/appointments", {
        doctorId,
        date,
        reason,
      });

      alert("Appointment booked");
      fetchAppointments();
    } catch (error) {
      console.error(error);
      alert("Error booking appointment");
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  return (
    <div className="min-h-screen bg-darkBg p-6">
  <div className="flex justify-between items-center mb-6">
    <h1 className="text-3xl font-bold text-primary">
      Patient Dashboard
    </h1>

    <button
      onClick={handleLogout}
      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:opacity-80"
    >
      Logout
    </button>
  </div>

      {/* 📅 Book Appointment */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Book Appointment</h2>

        <form onSubmit={handleBook} className="space-y-3">
          <select
            className="w-full p-3 border rounded-lg"
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            required
          >
            <option value="">Select Doctor</option>
            {doctors.map((doc) => (
              <option key={doc._id} value={doc._id}>
                {doc.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            className="w-full p-3 border rounded-lg"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Reason"
            className="w-full p-3 border rounded-lg"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
            Book
          </button>
        </form>
      </div>

      {/* 📄 Appointments */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">My Appointments</h2>

        {appointments.length === 0 ? (
          <p>No appointments yet</p>
        ) : (
          <ul className="space-y-3">
            {appointments.map((appt) => (
              <li
                key={appt._id}
                className="p-3 border rounded-lg flex justify-between"
              >
                <span>
                  Doctor: {appt.doctor?.name || "N/A"} |{" "}
                  {new Date(appt.date).toLocaleDateString()}
                </span>

                <span className="text-sm text-gray-600">
                  {appt.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default PatientDashboard;