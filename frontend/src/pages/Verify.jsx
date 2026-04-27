import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../api/axios";
import MainLayout from "../components/layouts/MainLayout";
import { Card, Button, Input } from "../components/ui";

function Verify() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      navigate("/patient");
    } catch (err) {
      alert("Authentication failed. Please verify credentials.");
    }
  };

  return (
    <MainLayout>
      <div className="animate-in fade-in duration-500 max-w-md mx-auto py-32">
        <Card className="shadow-2xl border-green-500/10">
          <header className="text-center mb-10">
             <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400 text-2xl mx-auto mb-6 shadow-inner">
                🛂
             </div>
             <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Security Verification</p>
             <h2 className="text-3xl font-black tracking-tight text-white">Finalize <span className="text-green-400">Access</span></h2>
             <p className="text-gray-500 text-xs font-medium mt-4 px-4 leading-relaxed">
               Input the temporary security key transmitted to your terminal console during registration.
             </p>
          </header>

          <form onSubmit={handleVerify} className="space-y-8">
            <Input
              type="password"
              label="Temporary Security Key"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="pt-4">
               <Button type="submit" className="w-full py-4 text-xs uppercase tracking-[0.2em]">
                 Authenticate Session
               </Button>
               <p className="text-center text-[9px] font-black text-gray-600 uppercase tracking-widest mt-8 italic">
                 Protected by MedCore HMS Security Protocols
               </p>
            </div>
          </form>
        </Card>
      </div>
    </MainLayout>
  );
}



export default Verify;