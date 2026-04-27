import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import MainLayout from "../components/layouts/MainLayout";
import { Card, Button, Input } from "../components/ui";

function Profile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    age: "",
    sex: "",
    phone: "",
    bloodGroup: "",
    height: "",
    weight: "",
  });

  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await api.get("/patient/me");
      setProfile({
        age: data.age || "",
        sex: data.sex || "",
        phone: data.phone || "",
        bloodGroup: data.bloodGroup || "",
        height: data.height || "",
        weight: data.weight || "",
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await api.put("/patient/me", profile);
      alert("Profile updated successfully");
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
    setLoading(false);
  };

  return (
    <MainLayout>
      <div className="animate-in fade-in duration-500 max-w-4xl mx-auto space-y-12">
        
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
           <div>
              <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Identity & Vitals</p>
              <h2 className="text-5xl font-black tracking-tight text-white">Your <span className="text-green-400">Profile</span></h2>
              <p className="text-gray-500 mt-2 font-medium">Manage your personal information and clinical baseline data.</p>
           </div>
           <div className="flex gap-3">
              <Button variant="secondary" onClick={() => navigate("/patient/reports")} icon="📊">Clinical Reports</Button>
           </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* LEFT: ACCOUNT INFO */}
           <Card className="lg:col-span-1 h-fit border-gray-800/50">
              <div className="flex flex-col items-center text-center p-4">
                 <div className="w-24 h-24 bg-green-500/10 rounded-[2.5rem] flex items-center justify-center text-green-400 text-4xl font-black mb-6 shadow-inner border border-green-500/10">
                    {user?.name?.[0]}
                 </div>
                 <h3 className="text-2xl font-black text-white">{user?.name}</h3>
                 <p className="text-gray-500 text-sm font-medium mb-8">{user?.email}</p>
                 
                 <div className="w-full space-y-4 pt-8 border-t border-gray-800/50">
                    <Button 
                      variant="ghost" 
                      onClick={() => navigate("/patient/change-password")} 
                      className="w-full text-[10px] uppercase tracking-widest"
                      icon="🔐"
                    >
                      Security Settings
                    </Button>
                    <Button 
                      variant="danger" 
                      onClick={() => { localStorage.clear(); window.location.href = "/login"; }} 
                      className="w-full text-[10px] uppercase tracking-widest"
                      icon="🚪"
                    >
                      Terminate Session
                    </Button>
                 </div>
              </div>
           </Card>

           {/* RIGHT: VITAL DATA FORM */}
           <Card className="lg:col-span-2 shadow-2xl border-green-500/10">
              <div className="space-y-10">
                 <div className="flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-green-500 rounded-full"></div>
                    <h3 className="text-xl font-black text-white uppercase tracking-wider">Baseline Information</h3>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Input
                      label="Contact Number"
                      placeholder="+91 XXXXX XXXXX"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                    <div className="grid grid-cols-2 gap-4">
                       <Input
                         label="Chronological Age"
                         placeholder="Years"
                         value={profile.age}
                         onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                       />
                       <div>
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block px-1">Biological Sex</label>
                          <select
                            value={profile.sex}
                            onChange={(e) => setProfile({ ...profile, sex: e.target.value })}
                            className="w-full bg-[#0b1220] border border-gray-800 p-4 rounded-2xl text-sm font-bold text-white focus:border-green-500 transition-all outline-none"
                          >
                            <option value="">Select</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                       </div>
                    </div>
                    <Input
                      label="Height (cm)"
                      placeholder="e.g. 175"
                      value={profile.height}
                      onChange={(e) => setProfile({ ...profile, height: e.target.value })}
                    />
                    <Input
                      label="Weight (kg)"
                      placeholder="e.g. 70"
                      value={profile.weight}
                      onChange={(e) => setProfile({ ...profile, weight: e.target.value })}
                    />
                    <div className="md:col-span-2">
                       <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block px-1">Blood Group Classification</label>
                       <select
                         value={profile.bloodGroup}
                         onChange={(e) => setProfile({ ...profile, bloodGroup: e.target.value })}
                         className="w-full bg-[#0b1220] border border-gray-800 p-4 rounded-2xl text-sm font-bold text-white focus:border-green-500 transition-all outline-none"
                       >
                         <option value="">Undetermined</option>
                         <option>A+</option><option>A-</option>
                         <option>B+</option><option>B-</option>
                         <option>AB+</option><option>AB-</option>
                         <option>O+</option><option>O-</option>
                       </select>
                    </div>
                 </div>

                 <div className="pt-8 border-t border-gray-800/50">
                    <Button 
                      onClick={handleSave} 
                      disabled={loading} 
                      className="w-full md:w-auto px-12 py-4 uppercase tracking-[0.2em] text-xs"
                    >
                      {loading ? "Transmitting..." : "Update Clinical Data"}
                    </Button>
                 </div>
              </div>
           </Card>
        </div>
      </div>
    </MainLayout>
  );
}



export default Profile;