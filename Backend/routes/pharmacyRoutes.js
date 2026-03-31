import express from "express";
import {
  getPrescriptions,
  markDispensed
} from "../controllers/pharmacyController.js";

import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// 💊 get prescriptions
router.get("/", protect, authorizeRoles("pharmacy"), getPrescriptions);

// ✅ mark dispensed
router.put("/:id/dispense", protect, authorizeRoles("pharmacy"), markDispensed);

export default router;