import { useState, useEffect } from "react";
import api from "../api/axios";

function PatientDashboard() {
  const [activeTab, setActiveTab] = useState("book");

  const [appointments, setAppointments] = useState([]);
  const [reports, setReports] = useState([]);

  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [department, setDepartment] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const [profile, setProfile] = useState({
    age: "",
    sex: "",
    bloodGroup: "",
    height: "",
    weight: "",
    phone: ""
  });

  // 🔥 LOAD PROFILE FROM BACKEND
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get("/patient/me");

        setProfile({
          age: data.age || "",
          sex: data.sex || "",
          phone: data.phone || "",
          bloodGroup: data.bloodGroup || "",
          height: data.height || "",
          weight: data.weight || ""
        });

      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();
  }, []);

  useEffect(() => {
    fetchAppointments();
    fetchReports();
    fetchDepartments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const { data } = await api.get("/appointments");
      setAppointments(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchReports = async () => {
    try {
      const { data } = await api.get("/patient/reports");
      setReports(data);
    } catch {
      setReports([]);
    }
  };

  const fetchDepartments = async () => {
    try {
      const { data } = await api.get("/doctor/departments");
      setDepartments(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!department) return;

    const fetchDoctors = async () => {
      try {
        const { data } = await api.get(
          `/doctor/doctors?department=${department}`
        );
        setDoctors(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchDoctors();
  }, [department]);

  const handleBook = async (e) => {
    e.preventDefault();

    try {
      await api.post("/appointments", {
        doctorId,
        date,
        reason,
      });

      // alert("Appointment booked ✅");

      setDepartment("");
      setDoctorId("");
      setDate("");
      setReason("");

      fetchAppointments();
      setActiveTab("appointments");

    } catch (err) {
      console.error(err.response?.data || err);
      // alert(err.response?.data?.message || "Error booking");
    }
  };

  // 🔥 SAVE PROFILE
  const handleSaveProfile = async () => {
    try {
      await api.put("/patient/me", {
        height: profile.height,
        weight: profile.weight,
        bloodGroup: profile.bloodGroup,
      });

      // alert("Profile updated ✅");

    } catch (err) {
      console.error(err);
      // alert("Error updating profile");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-white">
      <div className="flex justify-center">
        <div className="w-full max-w-5xl px-4 py-6">

          <h1 className="text-3xl font-bold mb-6">
            Patient <span className="text-green-400">Dashboard</span>
          </h1>

          {/* TABS */}
          <div className="flex gap-4 mb-8">
            {["book", "appointments", "reports", "profile"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-lg ${
                  activeTab === tab
                    ? "bg-green-500 text-black"
                    : "bg-[#0f172a] border border-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* BOOK */}
          {activeTab === "book" && (
            <form onSubmit={handleBook} className="space-y-4 max-w-xl mx-auto">

              <select
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  setDoctorId("");
                }}
                className="input"
              >
                <option value="">Select Department</option>
                {departments.map((d, i) => (
                  <option key={i}>{d}</option>
                ))}
              </select>

              <select
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                disabled={!department}
                className="input"
              >
                <option>
                  {department ? "Select Doctor" : "Select Department First"}
                </option>
                {doctors.map((doc) => (
                  <option key={doc._id} value={doc._id}>
                    {doc.name}
                  </option>
                ))}
              </select>

              <input type="date" className="input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />

              <textarea className="input"
                placeholder="Symptoms"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />

              <button className="bg-green-500 text-black px-4 py-2 rounded w-full">
                Book Appointment
              </button>
            </form>
          )}

          {/* APPOINTMENTS */}
          {activeTab === "appointments" && (
            <div className="space-y-4">
              {appointments.length === 0 ? (
                <p className="text-gray-400 text-center">
                  No appointments yet
                </p>
              ) : (
                appointments.map((appt) => (
                  <div
                    key={appt._id}
                    className="bg-[#0f172a] border border-gray-700 p-4 rounded-xl flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold text-white">
  {appt.doctor
    ? `${appt.doctor.name} | ${appt.doctor.department}`
    : "Doctor"}
</p>
                      <p className="text-gray-400 text-sm">
                        {new Date(appt.date).toDateString()}
                      </p>
                    </div>

                    <span className="px-3 py-1 rounded text-sm bg-yellow-500 text-black">
                      {appt.status || "pending"}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

          {/* 🔥 REPORTS TAB (FINAL VERSION) */}
{activeTab === "reports" && (
  <div className="space-y-4">

    {reports.length === 0 ? (
      <div className="text-center text-gray-400 mt-10">
        <p className="text-lg">No reports available</p>
        <p className="text-sm">Your lab reports will appear here</p>
      </div>
    ) : (
      reports.map((r) => (
        <div
          key={r._id}
          className="bg-[#0f172a] p-5 rounded-xl border border-gray-700 flex justify-between items-center"
        >
          {/* LEFT SIDE */}
          <div>
            <p className="font-semibold text-lg text-white">
              {r.tests?.join(", ") || "General Test"}
            </p>

            <p className="text-gray-400 text-sm">
              📅 {new Date(r.date).toDateString()}
            </p>

            <p className="text-gray-400 text-sm mt-1">
              Status:{" "}
              <span
                className={`${
                  r.testStatus === "completed"
                    ? "text-green-400"
                    : r.testStatus === "in-progress"
                    ? "text-yellow-400"
                    : "text-gray-400"
                }`}
              >
                {r.testStatus || "pending"}
              </span>
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col items-end gap-2">

            {r.reportUrl ? (
              <a
                href={`http://localhost:5000/${r.reportUrl}`}
                target="_blank"
                rel="noreferrer"
                className="bg-green-500 text-black px-4 py-1 rounded-lg text-sm font-semibold hover:scale-105 transition"
              >
                View Report
              </a>
            ) : (
              <span className="text-gray-500 text-sm">
                Not uploaded
              </span>
            )}

          </div>
        </div>
      ))
    )}

  </div>
)}

          {/* PROFILE */}
          {activeTab === "profile" && (
            <div className="max-w-md mx-auto bg-[#0f172a] p-6 rounded-xl border border-gray-700 space-y-4">

              <h2 className="text-xl font-semibold text-green-400">
                {user?.name}'s Profile
              </h2>

              <input value={user?.email} disabled className="input" />
              <input value={profile.phone} disabled className="input" />

              <div className="grid grid-cols-2 gap-3">
                <input value={profile.age} disabled className="input" />
                <input value={profile.sex} disabled className="input" />
              </div>

              <input
                placeholder="Height"
                value={profile.height}
                onChange={(e) =>
                  setProfile({ ...profile, height: e.target.value })
                }
                className="input"
              />

              <input
                placeholder="Weight"
                value={profile.weight}
                onChange={(e) =>
                  setProfile({ ...profile, weight: e.target.value })
                }
                className="input"
              />

              <select
                value={profile.bloodGroup}
                onChange={(e) =>
                  setProfile({ ...profile, bloodGroup: e.target.value })
                }
                className="input"
              >
                <option value="">Select Blood Group</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>AB-</option>
                <option>O+</option>
                <option>O-</option>
              </select>

              <button
                onClick={handleSaveProfile}
                className="bg-green-500 text-black px-4 py-2 rounded w-full font-semibold"
              >
                Save Changes
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default PatientDashboard;