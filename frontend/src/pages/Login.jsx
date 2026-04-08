import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checking, setChecking] = useState(true);

  const navigate = useNavigate();

  // 🔐 Auto redirect if already logged in
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        setChecking(false);
        return;
      }

      const user = JSON.parse(storedUser);

      if (user.role === "patient") navigate("/patient");
      else if (user.role === "doctor") navigate("/doctor");
      else if (user.role === "lab") navigate("/lab");
      else if (user.role === "pharmacy") navigate("/pharmacy");
      else if (user.role === "op") navigate("/op");
      else if (user.role === "admin") navigate("/admin");
      else setChecking(false);
    } catch {
      setChecking(false);
    }
  }, []);

  if (checking) return null;

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const { data } = await api.post("/auth/login", {
        email,
        password,
      });

     localStorage.setItem("token", data.token);
localStorage.setItem("user", JSON.stringify(data)); // ✅ keep this

const role = data.role; // ✅ FIX HERE

      // 🔥 Role-based redirect
      if (role === "patient") navigate("/patient");
      else if (role === "doctor") navigate("/doctor");
      else if (role === "lab") navigate("/lab");
      else if (role === "pharmacy") navigate("/pharmacy");
      else if (role === "op") navigate("/op");
      else if (role === "admin") navigate("/admin");
      else navigate("/");

    } catch (error) {
      console.error(error);
      // alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1220] px-6">
      <form
        onSubmit={handleLogin}
        className="bg-[#0f172a]/80 backdrop-blur-xl border border-green-500/10 p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          Offenso <span className="text-green-400">Login</span>
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-lg bg-[#0b1220] border border-gray-700 text-white focus:border-green-400 outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded-lg bg-[#0b1220] border border-gray-700 text-white focus:border-green-400 outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-gradient-to-r from-green-400 to-green-600 text-black p-3 rounded-lg font-semibold hover:scale-105 transition">
          Login
        </button>

        {/* ONLY PATIENT SIGNUP */}
        <p className="text-center mt-4 text-sm text-gray-400">
          New patient?{" "}
          <span
            className="text-green-400 cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Create Account
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;