import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { Card, Button, Input } from "../components/ui";

function LoginStaff() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (!storedUser) return;
      const user = JSON.parse(storedUser);
      if (user) {
        redirectByRole(user.role);
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  const redirectByRole = (role) => {
    if (role === "doctor") navigate("/doctor");
    else if (role === "lab") navigate("/lab");
    else if (role === "pharmacy") navigate("/pharmacy");
    else if (role === "op") navigate("/op");
    else if (role === "admin") navigate("/admin");
    else navigate("/");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      const { data } = await api.post("/auth/login", { email, password });
      
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      
      redirectByRole(data.role);
    } catch (error) {
      console.error(error);
      setError("Authorization failed. Please check your staff credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1220] px-6 relative overflow-hidden">
      {/* 🌌 BACKGROUND EFFECTS */}
      <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-green-500/5 blur-[120px] rounded-full"></div>
      <div className="absolute -bottom-20 -left-20 w-[600px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full"></div>

      <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in duration-500">
        
        <header className="text-center mb-10">
           <Link to="/" className="text-3xl font-black tracking-tight text-white hover:opacity-80 transition-opacity">
              Med<span className="text-green-400">Staff</span>
           </Link>
           <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3">Personnel Operations Gateway</p>
        </header>

        <Card className="p-10 shadow-3xl border-gray-800/80 bg-[#0f172a]/90 backdrop-blur-2xl">
          <div className="text-center mb-12">
             <h2 className="text-3xl font-black text-white tracking-tight">Identity Verification</h2>
             <p className="text-gray-500 text-sm font-medium mt-2">Authenticate to access clinical operations.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-6">
              <Input
                label="Institutional Email"
                type="email"
                placeholder="staff@medcore.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Input
                label="Personnel Access Key"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl animate-in shake duration-500">
                 <p className="text-red-400 text-[10px] font-black text-center uppercase tracking-widest">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full py-5 text-xs uppercase tracking-[0.3em]"
            >
              {loading ? "Verifying Credentials..." : "Authorize Clinical Access"}
            </Button>

            <div className="pt-6 text-center">
              <p className="text-sm text-gray-500 font-medium">
                Not staff?{" "}
                <Link to="/login" className="text-green-400 font-black hover:underline underline-offset-4 decoration-2">
                  Patient Portal
                </Link>
              </p>
            </div>
          </form>
        </Card>

        <footer className="mt-10 text-center space-y-4">
           <div className="inline-flex items-center gap-2 bg-red-500/10 px-4 py-1.5 rounded-full border border-red-500/10">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
              <p className="text-[8px] font-black text-red-400 uppercase tracking-widest">Restricted Access // Monitoring Active</p>
           </div>
        </footer>
      </div>
    </div>
  );
}

export default LoginStaff;