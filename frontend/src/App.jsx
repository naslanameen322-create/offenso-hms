import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import LoginStaff from "./pages/StaffLogin";
import Signup from "./pages/Signup";
import Verify from "./pages/Verify";

import PatientDashboard from "./pages/PatientDashboard";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";
import PatientConsultation from "./pages/PatientConsultation";

import DoctorDashboard from "./pages/DoctorDashboard";
import LabDashboard from "./pages/LabDashboard";
import PharmacyDashboard from "./pages/PharmacyDashboard";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminHome from "./pages/admin/AdminHome";
import AdminPatients from "./pages/admin/AdminPatients";
import AdminDoctors from "./pages/admin/AdminDoctors";
import AdminAppointments from "./pages/admin/AdminAppointments";
import AdminAnalytics from "./pages/admin/AdminAnalytics";

import ProtectedRoute from "./routes/ProtectedRoute";
import Home from "./pages/Home";
import ChangePassword from "./pages/ChangePassword";
import Consult from "./pages/Consult";
import ReceptionDashboard from "./pages/ReceptionDashboard";
function App() {
  return (
    <Router>
      <Routes>

        {/* 🌐 PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/login" element={<Login />} />
        <Route path="/staff-login" element={<LoginStaff />} />
        <Route
  path="/doctor/consult/:id"
  element={
    <ProtectedRoute role="doctor">
      <Consult />
    </ProtectedRoute>
  }
/>
        <Route
  path="/patient/change-password"
  element={
    <ProtectedRoute role="patient">
      <ChangePassword />
    </ProtectedRoute>
  }
/>

        {/* 👤 PATIENT ROUTES */}
        <Route
          path="/patient"
          element={
            <ProtectedRoute role="patient">
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/appointment/:id"
          element={
            <ProtectedRoute role="patient">
              <PatientConsultation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/reports"
          element={
            <ProtectedRoute role="patient">
              <Reports />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/profile"
          element={
            <ProtectedRoute role="patient">
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* 👨‍⚕️ DOCTOR */}
        <Route
          path="/doctor"
          element={
            <ProtectedRoute role="doctor">
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />

        {/* 🧪 LAB */}
        <Route
          path="/lab"
          element={
            <ProtectedRoute role="lab">
              <LabDashboard />
            </ProtectedRoute>
          }
        />

        {/* 💊 PHARMACY */}
        <Route
          path="/pharmacy"
          element={
            <ProtectedRoute role="pharmacy">
              <PharmacyDashboard />
            </ProtectedRoute>
          }
        />

        {/* 🏥 OP (RECEPTION) */}
        <Route
          path="/op"
          element={
            <ProtectedRoute role="op">
              <ReceptionDashboard />
            </ProtectedRoute>
          }
        />

        {/* 🛠️ ADMIN ROUTES (REFACTORED) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminHome />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="patients" element={<AdminPatients />} />
          <Route path="doctors" element={<AdminDoctors />} />
          <Route path="appointments" element={<AdminAppointments />} />
        </Route>

        {/* ❌ FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;