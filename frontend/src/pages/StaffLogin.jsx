import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

function LoginStaff() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) return; // ✅ prevent crash

  const user = JSON.parse(storedUser);

  if (user) {
    if (user.role === "doctor") navigate("/doctor");
    else if (user.role === "lab") navigate("/lab");
    else if (user.role === "pharmacy") navigate("/pharmacy");
    else if (user.role === "op") navigate("/op");
    else if (user.role === "admin") navigate("/admin");
  }
}, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const { data } = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      const role = data.user.role;

      if (role === "doctor") navigate("/doctor");
      else if (role === "lab") navigate("/lab");
      else if (role === "pharmacy") navigate("/pharmacy");
      else if (role === "op") navigate("/op");
      else if (role === "admin") navigate("/admin");
      else navigate("/");

    } catch (error) {
      console.error(error);
      // alert("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1220] px-6">
      <form
        onSubmit={handleLogin}
        className="bg-[#0f172a]/80 backdrop-blur-xl border border-green-500/10 p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          Offenso <span className="text-green-400">Staff Login</span>
        </h2>

        <input
          type="email"
          placeholder="Staff Email"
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
          Login as Staff
        </button>

        <p className="text-center mt-4 text-sm text-gray-500">
          Patient?{" "}
          <Link to="/login" className="text-green-400">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}

export default LoginStaff;