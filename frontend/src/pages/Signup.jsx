import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { Card, Button, Input } from "../components/ui";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.post("/auth/register", {
        name,
        email,
        age,
        role: "patient"
      });

      setMessage("Success: Clinical profile initiated.");
      setTimeout(() => {
        navigate("/verify", { state: { email } });
      }, 2000);

    } catch (error) {
      console.error(error.response?.data || error.message);
      setMessage(error.response?.data?.message || "Registration failed. Data integrity error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1220] px-6 relative overflow-hidden">
      {/* 🌌 BACKGROUND EFFECTS */}
      <div className="absolute top-1/3 -right-20 w-[500px] h-[500px] bg-green-500/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-blue-500/5 blur-[100px] rounded-full"></div>

      <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in duration-500">
        
        <header className="text-center mb-10">
           <Link to="/" className="text-3xl font-black tracking-tight text-white hover:opacity-80 transition-opacity">
              Med<span className="text-green-400">Core</span>
           </Link>
           <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3">Patient Enrollment</p>
        </header>

        <Card className="p-10 shadow-3xl border-gray-800/80 bg-[#0f172a]/90 backdrop-blur-2xl">
          <div className="text-center mb-12">
             <h2 className="text-3xl font-black text-white tracking-tight">Create Profile</h2>
             <p className="text-gray-500 text-sm font-medium mt-2">Initialize your digital medical record.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-8">
            <div className="space-y-6">
              <Input
                label="Full Legal Name"
                type="text"
                placeholder="Johnathan Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="md:col-span-2">
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="name@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                 </div>
                 <div>
                    <Input
                      label="Age"
                      type="number"
                      placeholder="25"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      required
                    />
                 </div>
              </div>
            </div>

            {message && (
              <div className={`p-4 rounded-2xl border ${message.includes("Success") ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-red-500/10 border-red-500/20 text-red-400"} text-[10px] font-black text-center uppercase tracking-widest`}>
                {message}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full py-5 text-xs uppercase tracking-[0.3em]"
            >
              {loading ? "Transmitting data..." : "Initialize Profile"}
            </Button>

            <div className="pt-6 text-center">
              <p className="text-sm text-gray-500 font-medium">
                Existing patient?{" "}
                <Link to="/login" className="text-green-400 font-black hover:underline underline-offset-4 decoration-2">
                  Sign In
                </Link>
              </p>
            </div>
          </form>
        </Card>

        <footer className="mt-10 text-center">
           <p className="text-[9px] font-black text-gray-700 uppercase tracking-[0.2em]">
              Trusted by 50,000+ Patients Globally
           </p>
        </footer>
      </div>
    </div>
  );
}



export default Signup;