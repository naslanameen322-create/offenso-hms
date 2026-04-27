import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import MainLayout from "../components/layouts/MainLayout";
import { Card, Button, Input } from "../components/ui";

function ChangePassword() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (form.newPassword !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await api.put("/patient/change-password", {
        oldPassword: form.oldPassword,
        newPassword: form.newPassword,
      });

      alert("Password updated successfully");
      navigate("/patient/profile");

    } catch (err) {
      alert(err.response?.data?.message || "Error during update");
    }
  };

  return (
    <MainLayout>
      <div className="animate-in fade-in duration-500 max-w-lg mx-auto py-20">
        <Card className="shadow-2xl border-green-500/10">
          <header className="text-center mb-10">
             <div className="w-16 h-16 bg-gray-800/50 rounded-2xl flex items-center justify-center text-gray-400 text-2xl mx-auto mb-6 shadow-inner">
                🔐
             </div>
             <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Security Authentication</p>
             <h2 className="text-3xl font-black tracking-tight text-white">Update <span className="text-green-400">Credentials</span></h2>
          </header>

          <div className="space-y-6">
            <Input
              type="password"
              name="oldPassword"
              label="Existing Password"
              placeholder="••••••••"
              value={form.oldPassword}
              onChange={handleChange}
            />

            <Input
              type="password"
              name="newPassword"
              label="New Secure Password"
              placeholder="••••••••"
              value={form.newPassword}
              onChange={handleChange}
            />

            <Input
              type="password"
              name="confirmPassword"
              label="Confirm New Password"
              placeholder="••••••••"
              value={form.confirmPassword}
              onChange={handleChange}
            />

            <div className="pt-6 space-y-4">
              <Button
                onClick={handleSubmit}
                className="w-full py-4 text-xs uppercase tracking-[0.2em]"
              >
                Synchronize New Password
              </Button>
              <Button
                variant="ghost"
                onClick={() => navigate("/patient/profile")}
                className="w-full text-[10px] uppercase tracking-widest text-gray-500"
              >
                Abort & Return
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}



export default ChangePassword;