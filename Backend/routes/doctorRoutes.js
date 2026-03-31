import express from "express";
import {
  createDoctor,
  getAllDoctors,
  getDoctorById,
  getDepartments,
  getDoctorsByDepartment,
  deleteDoctor,
  getDoctorAppointments,
  updateAppointmentStatus,
  submitReport
} from "../controllers/doctorController.js";

import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

/////////////////////////////////////////////////////
// 🔥 DOCTOR DASHBOARD ROUTES (PROTECTED)
/////////////////////////////////////////////////////

// 📅 Get appointments for logged-in doctor
router.get(
  "/appointments",
  protect,
  authorizeRoles("doctor"),
  getDoctorAppointments
);

// ✅ Approve / Reject appointment
router.put(
  "/appointments/:id",
  protect,
  authorizeRoles("doctor"),
  updateAppointmentStatus
);

// 🧾 Submit report
router.post(
  "/report/:id",
  protect,
  authorizeRoles("doctor"),
  submitReport
);

/////////////////////////////////////////////////////
// 🔓 PUBLIC / ADMIN ROUTES
/////////////////////////////////////////////////////

// ➕ Create doctor (admin use)
router.post("/", createDoctor);

// 📄 Get all doctors
router.get("/", getAllDoctors);

// 🏥 Get all departments
router.get("/departments", getDepartments);

// 👨‍⚕️ Get doctors by department
router.get("/doctors", getDoctorsByDepartment);

// ❗ IMPORTANT: KEEP THIS LAST
// 🔍 Get doctor by ID
router.get("/:id", getDoctorById);

// ❌ Delete doctor
router.delete("/:id", deleteDoctor);

export default router;