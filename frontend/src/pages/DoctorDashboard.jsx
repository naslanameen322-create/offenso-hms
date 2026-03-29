import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function DoctorDashboard() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);

  const [selectedPatient, setSelectedPatient] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [code, setCode] = useState("");
  const [medicine, setMedicine] = useState("");
  const [dosage, setDosage] = useState("");
  const [testType, setTestType] = useState("");

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  // 📄 Fetch appointments
  const fetchAppointments = async () => {
    try {
      const { data } = await api.get("/doctor/appointments");
      setAppointments(data);
    } catch (error) {
      console.error(error);
    }
  };

  // 🧠 Add medical record
  
  // ONLY showing FIXED submit part

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!selectedPatient) {
    alert("Select a patient first");
    return;
  }

  try {
    await api.post("/doctor/record", {
      patientId: selectedPatient,
      diagnosis,
      code,
      prescription: [
        {
          medicine,
          dosage,
        },
      ],
      tests: testType
        ? [
            {
              testType,
            },
          ]
        : [],
    });

    alert("Medical record added");

    setDiagnosis("");
    setCode("");
    setMedicine("");
    setDosage("");
    setTestType("");
  } catch (error) {
    console.error(error.response?.data || error.message);
    alert(error.response?.data?.message || "Error adding record");
  }
};

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div className="min-h-screen bg-green-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-700">
          Doctor Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      {/* 📄 Appointments */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">My Appointments</h2>

        {appointments.length === 0 ? (
          <p>No appointments</p>
        ) : (
          <ul className="space-y-3">
            {appointments.map((appt) => (
              <li
                key={appt._id}
                className="p-3 border rounded-lg flex justify-between items-center"
              >
                <span>
                  {appt.patient?.name} |{" "}
                  {new Date(appt.date).toLocaleDateString()}
                </span>

                <button
                  onClick={() => setSelectedPatient(appt.patient._id)}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Select
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 🧠 Add Medical Record */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          Add Medical Record
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Diagnosis"
            className="w-full p-3 border rounded-lg"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Diagnosis Code"
            className="w-full p-3 border rounded-lg"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />

          <input
            type="text"
            placeholder="Medicine"
            className="w-full p-3 border rounded-lg"
            value={medicine}
            onChange={(e) => setMedicine(e.target.value)}
          />

          <input
            type="text"
            placeholder="Dosage"
            className="w-full p-3 border rounded-lg"
            value={dosage}
            onChange={(e) => setDosage(e.target.value)}
          />

          <input
            type="text"
            placeholder="Test (e.g., X-ray)"
            className="w-full p-3 border rounded-lg"
            value={testType}
            onChange={(e) => setTestType(e.target.value)}
          />

          <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default DoctorDashboard;