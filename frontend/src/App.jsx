import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import LoginStaff from "./pages/StaffLogin";
import Signup from "./pages/Signup";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import LabDashboard from "./pages/LabDashboard";
import PharmacyDashboard from "./pages/PharmacyDashboard";
import Home from "./pages/Home";
import Appointment from "./pages/Appointment";
import AdminDashboard from "./pages/AdminDashboard";  

// Temporary placeholder pages
const Doctor = () => <h1>Doctor Dashboard</h1>;
const Lab = () => <h1>Lab Dashboard</h1>;
const Pharmacy = () => <h1>Pharmacy Dashboard</h1>;
const OP = () => <h1>Receptionist Dashboard</h1>;
const Admin = () => <h1>Admin Dashboard</h1>;

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth */}
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/staff-login" element={<LoginStaff />} />

        {/* Patient */}
        <Route
          path="/patient"
          element={
            <ProtectedRoute role="patient">
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        {/* Doctor */}
        <Route
  path="/doctor"
  element={
    <ProtectedRoute role="doctor">
      <DoctorDashboard />
    </ProtectedRoute>
  }
/>

        {/* Lab */}
       <Route
  path="/lab"
  element={
    <ProtectedRoute role="lab">
      <LabDashboard />
    </ProtectedRoute>
  }
/>

        {/* Pharmacy */}
        <Route
  path="/pharmacy"
  element={
    <ProtectedRoute role="pharmacy">
      <PharmacyDashboard />
    </ProtectedRoute>
  }
/>

        {/* Receptionist (OP) */}
        <Route
          path="/op"
          element={
            <ProtectedRoute role="op">
              <OP />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;