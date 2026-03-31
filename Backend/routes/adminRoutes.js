import express from "express";
import {
  getAdminStats,
  getAllUsers,
  updateUserRole,
  deleteUser,
  getAllDoctorsAdmin,
  deleteDoctorAdmin,
  getAllAppointmentsAdmin,
  getLabOverview,
  getPharmacyOverview
} from "../controllers/adminController.js";

import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// 🔐 ALL ADMIN ONLY
router.use(protect, authorizeRoles("admin"));

// 📊 stats
router.get("/stats", getAdminStats);

// 👥 users
router.get("/users", getAllUsers);
router.put("/users/:id/role", updateUserRole);
router.delete("/users/:id", deleteUser);

// 🩺 doctors
router.get("/doctors", getAllDoctorsAdmin);
router.delete("/doctors/:id", deleteDoctorAdmin);

// 📅 appointments
router.get("/appointments", getAllAppointmentsAdmin);

// 🧪 lab
router.get("/lab", getLabOverview);

// 💊 pharmacy
router.get("/pharmacy", getPharmacyOverview);

export default router;