import express from "express";
import {
  getPrescriptions,
  markDispensed
} from "../controllers/pharmacyController.js";

import { protect, authorize } from "../middlewares/authMiddleware.js";

const router = express.Router();

// 💊 get prescriptions
router.get("/", protect, authorize("pharmacy"), getPrescriptions);

// ✅ mark dispensed
router.put("/:id/dispense", protect, authorize("pharmacy"), markDispensed);

export default router;