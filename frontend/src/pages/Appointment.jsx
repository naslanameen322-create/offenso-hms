import Layout from "../components/Layout";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Appointment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    age: "",
    sex: "",
    department: "",
    doctorId: "",
    date: "",
    reason: "",
  });

  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🏥 fetch departments
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const { data } = await api.get("/doctor/departments");
        setDepartments(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchDepartments();
  }, []);

  // 👨‍⚕️ fetch doctors when department changes
  useEffect(() => {
    if (!form.department) return;

    const fetchDoctors = async () => {
      try {
        const { data } = await api.get(
          `/doctor/doctors?department=${form.department}`
        );
        setDoctors(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchDoctors();
  }, [form.department]);

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const { data } = await api.post("/appointments/guest", form);

    // ✅ SAVE BOTH
    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("token", data.token);

    window.location.href = "/patient";

  } catch (err) {
    console.error(err.response?.data || err);
    // alert(err.response?.data?.message || "Error booking appointment");
  }
};

  return (
    <Layout>
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

          {/* 🧾 FORM */}
          <div className="bg-[#0b1220]/80 backdrop-blur-xl border border-green-500/10 p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-white mb-6">
              Book an <span className="text-green-400">Appointment</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input name="name" placeholder="Full Name"
                value={form.name} onChange={handleChange}
                className="input" required />

              <input name="phone" placeholder="Phone Number"
                value={form.phone} onChange={handleChange}
                className="input" required />

              <input type="email" name="email" placeholder="Email"
                value={form.email} onChange={handleChange}
                className="input" required />

              <input type="password" name="password" placeholder="Password"
                value={form.password} onChange={handleChange}
                className="input" required />

              {/* AGE + SEX */}
              <div className="grid grid-cols-2 gap-4">
                <input name="age" placeholder="Age"
                  value={form.age} onChange={handleChange}
                  className="input" required />

                <select name="sex"
                  value={form.sex} onChange={handleChange}
                  className="input" required>
                  <option value="">Sex</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* 🏥 DEPARTMENT */}
              <select name="department"
                value={form.department}
                onChange={handleChange}
                className="input" required>
                <option value="">Select Department</option>
                {departments.map((d, i) => (
                  <option key={i} value={d}>{d}</option>
                ))}
              </select>

              {/* 👨‍⚕️ DOCTOR */}
              <select name="doctorId"
                value={form.doctorId}
                onChange={handleChange}
                className="input"
                disabled={!form.department}
                required>
                <option value="">
                  {form.department ? "Select Doctor" : "Select Department First"}
                </option>

                {doctors.map((doc) => (
                  <option key={doc._id} value={doc._id}>
                    {doc.name}
                  </option>
                ))}
              </select>

              <input type="date" name="date"
                value={form.date}
                onChange={handleChange}
                className="input" required />

              <textarea name="reason"
                placeholder="Brief Description of Symptoms"
                value={form.reason}
                onChange={handleChange}
                className="input"
              />

              <button className="w-full bg-gradient-to-r from-green-400 to-green-600 text-black py-3 rounded-lg font-semibold hover:scale-105 transition">
                Submit
              </button>
            </form>
          </div>

          {/* IMAGE */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
              alt="doctor"
              className="rounded-xl border border-gray-800"
            />
            <div className="absolute inset-0 bg-black/30 rounded-xl"></div>
          </div>
        </div>
      </section>

      {/* WHY SECTION */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white mb-6">
          Why Choose <span className="text-green-400">Offenso Hospital?</span>
        </h2>

        <ul className="space-y-3 text-gray-400">
          <li>✔ Experienced medical professionals</li>
          <li>✔ Cutting-edge diagnostic facilities</li>
          <li>✔ Compassionate patient care</li>
          <li>✔ Fast and reliable results</li>
        </ul>
      </section>
    </Layout>
  );
}

export default Appointment;