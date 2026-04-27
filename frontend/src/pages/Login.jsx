import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { Card, Button, Input } from "../components/ui";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (!storedUser) {
        setChecking(false);
        return;
      }
      const user = JSON.parse(storedUser);
      redirectByRole(user.role);
    } catch {
      setChecking(false);
    }
  }, []);

  const redirectByRole = (role) => {
    if (role === "patient") navigate("/patient");
    else if (role === "doctor") navigate("/doctor");
    else if (role === "lab") navigate("/lab");
    else if (role === "pharmacy") navigate("/pharmacy");
    else if (role === "op") navigate("/op");
    else if (role === "admin") navigate("/admin");
    else setChecking(false);
  };

  if (checking) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      redirectByRole(data.role);
    } catch (err) {
      console.error(err);
      setError("Invalid credentials. Please verify your identity.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1220] px-6 relative overflow-hidden">
      {/* 🌌 BACKGROUND EFFECTS */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-green-500/10 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/5 blur-[100px] rounded-full"></div>

      <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in duration-500">
        
        <header className="text-center mb-10">
           <Link to="/" className="text-3xl font-black tracking-tight text-white hover:opacity-80 transition-opacity">
              Med<span className="text-green-400">Core</span>
           </Link>
           <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3">Secure HMS Gateway</p>
        </header>

        <Card className="p-10 shadow-3xl border-gray-800/80 bg-[#0f172a]/90 backdrop-blur-2xl">
          <div className="text-center mb-12">
             <h2 className="text-3xl font-black text-white tracking-tight">Access Portal</h2>
             <p className="text-gray-500 text-sm font-medium mt-2">Sign in to your clinical workspace.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-6">
              <Input
                label="Registered Email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Input
                label="Access Password"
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
              {loading ? "Decrypting credentials..." : "Authenticate Session"}
            </Button>

            <div className="pt-6 text-center">
              <p className="text-sm text-gray-500 font-medium">
                New clinical user?{" "}
                <Link to="/signup" className="text-green-400 font-black hover:underline underline-offset-4 decoration-2">
                  Initiate Profile
                </Link>
              </p>
            </div>
          </form>
        </Card>

        <footer className="mt-10 text-center space-y-4">
           <Link to="/staff-login" className="text-[9px] font-black text-gray-600 hover:text-green-400 uppercase tracking-[0.3em] transition-colors block">
              Staff & Medical Personnel Login
           </Link>
           <div className="h-px w-8 bg-gray-800 mx-auto"></div>
           <p className="text-[8px] text-gray-700 uppercase font-black tracking-widest">Protocol v4.2 // HIPAA Compliant</p>
        </footer>
      </div>
    </div>
  );
}


export default Login;