import { useState, useEffect } from "react";
import api from "../api/axios";

function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState("pending");

  const [appointments, setAppointments] = useState([]);
  const [selected, setSelected] = useState(null);

  const [report, setReport] = useState({
    diagnosis: "",
    code: "",
    medicines: "",
    tests: "",
    notes: "",
  });

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const { data } = await api.get("/doctor/appointments");
      setAppointments(data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/doctor/appointments/${id}`, { status });
      fetchAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitReport = async () => {
    try {
      await api.post(`/doctor/report/${selected._id}`, report);

      // alert("Report submitted ✅");

      setSelected(null);
      setReport({
        diagnosis: "",
        code: "",
        medicines: "",
        tests: "",
        notes: "",
      });

      setActiveTab("pending");
      fetchAppointments();

    } catch (err) {
      console.error(err);
      // alert("Error submitting report");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-white">
      <div className="max-w-6xl mx-auto px-4 py-6">

        <h1 className="text-3xl font-bold mb-6">
          Doctor <span className="text-green-400">Dashboard</span>
        </h1>

        {/* 🔥 TABS */}
        <div className="flex gap-4 mb-8">
          {["pending", "approved", "consult"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg capitalize ${
                activeTab === tab
                  ? "bg-green-500 text-black font-semibold"
                  : "bg-[#0f172a] border border-gray-700 hover:border-green-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 🔥 PENDING */}
        {activeTab === "pending" && (
          <div className="space-y-4">
            {appointments.filter((a) => a.status === "pending").length === 0 ? (
              <p className="text-gray-400 text-center">
                No pending appointments
              </p>
            ) : (
              appointments
                .filter((a) => a.status === "pending")
                .map((appt) => (
                  <div
                    key={appt._id}
                    className="bg-[#0f172a] p-5 rounded-xl border border-gray-700 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold text-lg">
                        {appt.patient?.name}
                      </p>

                      <p className="text-gray-400 text-sm">
                        📅 {new Date(appt.date).toDateString()}
                      </p>

                      <p className="text-gray-400 text-sm mt-1">
                        📝 {appt.reason || "No symptoms provided"}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => updateStatus(appt._id, "confirmed")}
                        className="bg-green-500 text-black px-4 py-1 rounded-md font-semibold"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => updateStatus(appt._id, "rejected")}
                        className="bg-red-500 px-4 py-1 rounded-md"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))
            )}
          </div>
        )}

        {/* 🔥 APPROVED */}
        {activeTab === "approved" && (
          <div className="space-y-4">
            {appointments.filter((a) => a.status === "confirmed").length === 0 ? (
              <p className="text-gray-400 text-center">
                No approved appointments
              </p>
            ) : (
              appointments
                .filter((a) => a.status === "confirmed")
                .map((appt) => (
                  <div
                    key={appt._id}
                    className="bg-[#0f172a] p-5 rounded-xl border border-gray-700 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold text-lg">
                        {appt.patient?.name}
                      </p>

                      <p className="text-gray-400 text-sm">
                        📅 {new Date(appt.date).toDateString()}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setSelected(appt);
                        setActiveTab("consult");
                      }}
                      className="bg-green-500 text-black px-4 py-1 rounded-md font-semibold"
                    >
                      Start Consultation
                    </button>
                  </div>
                ))
            )}
          </div>
        )}

        {/* 🔥 CONSULT */}
        {activeTab === "consult" && selected && (
          <div className="bg-[#0f172a] p-6 rounded-xl border border-gray-700 space-y-5 max-w-2xl mx-auto">

            <h2 className="text-xl font-semibold text-green-400">
              Consulting: {selected.patient?.name}
            </h2>

            <div className="text-gray-400 text-sm">
              📅 {new Date(selected.date).toDateString()}
            </div>

            <div className="bg-[#0b1220] p-3 rounded-lg border border-gray-700">
              <p className="text-gray-300">
                <span className="font-semibold">Symptoms:</span>{" "}
                {selected.reason || "Not provided"}
              </p>
            </div>

            <input
              placeholder="Diagnosis"
              value={report.diagnosis}
              onChange={(e) =>
                setReport({ ...report, diagnosis: e.target.value })
              }
              className="input"
            />

            <input
              placeholder="ICD Code"
              value={report.code}
              onChange={(e) =>
                setReport({ ...report, code: e.target.value })
              }
              className="input"
            />

            <textarea
              placeholder="Medicines (comma separated)"
              value={report.medicines}
              onChange={(e) =>
                setReport({ ...report, medicines: e.target.value })
              }
              className="input"
            />

            <textarea
              placeholder="Lab Tests Required"
              value={report.tests}
              onChange={(e) =>
                setReport({ ...report, tests: e.target.value })
              }
              className="input"
            />

            <textarea
              placeholder="Additional Notes"
              value={report.notes}
              onChange={(e) =>
                setReport({ ...report, notes: e.target.value })
              }
              className="input"
            />

            <button
              onClick={handleSubmitReport}
              className="bg-green-500 text-black px-4 py-2 rounded w-full font-semibold"
            >
              Submit Consultation
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default DoctorDashboard;