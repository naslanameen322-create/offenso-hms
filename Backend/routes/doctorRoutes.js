import express from "express";

import {
  createDoctor,
  getAllDoctors,
  getDoctorById,
  getDepartments,
  getDoctorsByDepartment,
  deleteDoctor,

  // 🔥 NEW FLOW
  getDoctorAppointments,
  getSingleAppointment,
  consultPatient

} from "../controllers/doctorController.js";

import { protect, authorize } from "../middlewares/authMiddleware.js";

const router = express.Router();

/////////////////////////////////////////////////////
// 🔥 DOCTOR DASHBOARD (NEW FLOW)
/////////////////////////////////////////////////////

// 📅 Get all assigned appointments
router.get(
  "/appointments",
  protect,
  authorize("doctor"),
  getDoctorAppointments
);

// 🔍 Get single appointment (for consult page)
router.get(
  "/appointments/:id",
  protect,
  authorize("doctor"),
  getSingleAppointment
);

// 🩺 CONSULT PATIENT (MAIN FEATURE)
router.put(
  "/consult/:id",
  protect,
  authorize("doctor"),
  consultPatient
);

/////////////////////////////////////////////////////
// 🏥 DOCTOR DATA (USED BY OP)
/////////////////////////////////////////////////////

// 📄 Get all doctors
router.get("/", getAllDoctors);

// 🏥 Get departments
router.get("/departments", getDepartments);

// 👨‍⚕️ Get doctors by department
router.get("/department", getDoctorsByDepartment);

/////////////////////////////////////////////////////
// 🔐 ADMIN
/////////////////////////////////////////////////////

// ➕ Create doctor
router.post("/", protect, authorize("admin"), createDoctor);

// ❌ Delete doctor
router.delete("/:id", protect, authorize("admin"), deleteDoctor);

/////////////////////////////////////////////////////
// ❗ KEEP LAST
/////////////////////////////////////////////////////

// 🔍 Get doctor by ID
router.get("/:id", getDoctorById);

export default router;