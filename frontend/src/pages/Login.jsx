import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useEffect } from "react";

function Login() {
  useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    if (user.role === "patient") navigate("/patient");
    else if (user.role === "doctor") navigate("/doctor");
    else if (user.role === "lab") navigate("/lab");
    else if (user.role === "pharmacy") navigate("/pharmacy");
  }
}, []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const { data } = await api.post("/auth/login", {
        email,
        password,
      });

      // Save token + user
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      // 🔥 Role-based redirect
      if (data.role === "patient") {
        navigate("/patient");
      } else if (data.role === "doctor") {
        navigate("/doctor");
      } else if (data.role === "lab") {
        navigate("/lab");
      } else if (data.role === "pharmacy") {
        navigate("/pharmacy");
      } else if (data.role === "op") {
        navigate("/op");
      } else if (data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >
        <h2 className="text-2xl font-bold text-center text-green-600 mb-6">
          Offenso HMS
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 border rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 border rounded-lg"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700"
        >
          Login
        </button>
        <p className="text-center mt-4 text-sm">
  Don't have an account?{" "}
  <span
    className="text-green-600 cursor-pointer"
    onClick={() => navigate("/signup")}
  >
    Sign Up
  </span>
</p>
      </form>
    </div>
  );
}

export default Login;