import express from "express";
import { protect, authorize } from "../middlewares/authMiddleware.js";

import {
  getPatientProfile,
  updatePatientProfile,
  changePassword,
  getPatientReports
} from "../controllers/patientController.js";

const router = express.Router();

/* ================================
   👤 PROFILE ROUTES
================================ */

// GET PROFILE
router.get(
  "/me",
  protect,
  authorize("patient"),
  getPatientProfile
);

// UPDATE PROFILE
router.put(
  "/me",
  protect,
  authorize("patient"),
  updatePatientProfile
);

// 🔐 CHANGE PASSWORD
router.put(
  "/change-password",
  protect,
  authorize("patient"),
  changePassword
);

/* ================================
   📄 REPORTS
================================ */

router.get(
  "/reports",
  protect,
  authorize("patient"),
  getPatientReports
);

export default router;