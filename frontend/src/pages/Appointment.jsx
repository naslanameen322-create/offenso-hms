import MainLayout from "../components/layouts/MainLayout";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { Card, Button, Input } from "../components/ui";

function Appointment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    sex: "",
    department: "",
    reason: "",
  });

  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ================================
     🏥 FETCH DEPARTMENTS
  ================================= */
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

  /* ================================
     📤 SUBMIT APPOINTMENT
  ================================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/appointments/guest", form);
      setMessage("Success: Digital entry created. Check console for temporary credentials.");
      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      console.error(err.response?.data || err);
      setMessage("Transmission error. Please verify input data.");
    }
  };

  return (
    <MainLayout>
      <div className="animate-in fade-in duration-700 space-y-20 pb-24">
        
        <section className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* 🧾 FORM SIDE */}
          <div className="space-y-10">
            <header>
               <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Institutional Access</p>
               <h2 className="text-5xl font-black tracking-tight text-white leading-tight">
                 Schedule Your <span className="text-green-400">Clinical Intake</span>
               </h2>
               <p className="text-gray-500 font-medium mt-4">
                 Our scheduling protocol ensures priority allocation based on clinical requirements.
               </p>
            </header>

            <Card className="shadow-2xl border-green-500/10">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-6">
                   <Input
                     name="name"
                     label="Full Legal Name"
                     placeholder="Johnathan Doe"
                     value={form.name}
                     onChange={handleChange}
                     required
                   />
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        name="phone"
                        label="Primary Contact"
                        placeholder="+1 XXXXX XXXXX"
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                      <Input
                        type="email"
                        name="email"
                        label="Electronic Mail"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                   </div>

                   <div className="grid grid-cols-2 gap-6">
                     <Input
                       name="age"
                       label="Age"
                       placeholder="Years"
                       value={form.age}
                       onChange={handleChange}
                       required
                     />
                     <div>
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block px-1">Biological Sex</label>
                        <select
                          name="sex"
                          value={form.sex}
                          onChange={handleChange}
                          className="w-full bg-[#0b1220] border border-gray-800 p-4 rounded-2xl text-sm font-bold text-white focus:border-green-500 transition-all outline-none"
                          required
                        >
                          <option value="">Select</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                     </div>
                   </div>

                   <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block px-1">Clinical Department</label>
                      <select
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        className="w-full bg-[#0b1220] border border-gray-800 p-4 rounded-2xl text-sm font-bold text-white focus:border-green-500 transition-all outline-none"
                        required
                      >
                        <option value="">Select Department</option>
                        {departments.map((d, i) => (
                          <option key={i} value={d}>{d}</option>
                        ))}
                      </select>
                   </div>

                   <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block px-1">Reason for Encounter</label>
                      <textarea
                        name="reason"
                        placeholder="Briefly describe primary symptoms or consultation requirements..."
                        value={form.reason}
                        onChange={handleChange}
                        className="w-full bg-[#0b1220] border border-gray-800 p-4 rounded-2xl text-sm font-bold text-white focus:border-green-500 transition-all outline-none min-h-[100px]"
                        required
                      />
                   </div>
                </div>

                <div className="pt-6">
                   <Button type="submit" className="w-full py-5 text-xs uppercase tracking-[0.3em]">
                     Transmit Intake Request
                   </Button>
                   {message && (
                     <p className={`text-center text-[10px] font-black uppercase tracking-widest mt-6 ${message.includes("Success") ? "text-green-500" : "text-red-500"}`}>
                       {message}
                     </p>
                   )}
                </div>
              </form>
            </Card>
          </div>

          {/* 🖼️ VISUAL SIDE */}
          <div className="hidden lg:block space-y-12">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-[3rem] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
              <img
                src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&q=80&w=2070"
                alt="doctor"
                className="relative rounded-[3rem] border border-gray-800 grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220] via-transparent to-transparent rounded-[3rem]"></div>
              <div className="absolute bottom-10 left-10 right-10 p-8 bg-[#0f172a]/80 backdrop-blur-md rounded-[2rem] border border-gray-700/50 shadow-2xl">
                 <p className="text-white font-black text-lg tracking-tight">"Efficiency in medical scheduling translates directly to superior patient outcomes."</p>
                 <p className="text-green-500 font-bold text-xs mt-2 uppercase tracking-widest">— MedCore Clinical Protocol</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
               <Card className="p-8 border-gray-800/50 bg-[#0f172a]/30">
                  <h4 className="text-white font-black text-2xl tracking-tighter mb-2">24/7</h4>
                  <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Active Triage</p>
               </Card>
               <Card className="p-8 border-gray-800/50 bg-[#0f172a]/30">
                  <h4 className="text-white font-black text-2xl tracking-tighter mb-2">15m</h4>
                  <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Avg Response</p>
               </Card>
            </div>
          </div>
        </section>

        {/* TRUST SECTION */}
        <section className="max-w-6xl mx-auto px-6">
          <Card className="bg-[#0f172a]/20 border-gray-800/30 p-16">
            <h2 className="text-3xl font-black text-white mb-10 tracking-tight">
              Institutional <span className="text-green-400">Excellence</span>
            </h2>

            <div className="grid md:grid-cols-4 gap-12">
               {[
                 { title: "Clinical Mastery", desc: "Practitioners at the top of their specialized fields." },
                 { title: "Advanced Ops", desc: "Latest diagnostic arrays and operative robotics." },
                 { title: "Patient Priority", desc: "Centered care focused on accelerated recovery." },
                 { title: "Secure Records", desc: "Military-grade encryption for all medical data." }
               ].map((item, idx) => (
                 <div key={idx} className="space-y-4">
                    <div className="w-1.5 h-6 bg-green-500 rounded-full"></div>
                    <h4 className="text-white font-black text-sm uppercase tracking-wider">{item.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                 </div>
               ))}
            </div>
          </Card>
        </section>
      </div>
    </MainLayout>
  );
}



export default Appointment;