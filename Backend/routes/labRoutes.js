import express from "express";
import {
  getLabTests,
  updateTestStatus,
  uploadReport
} from "../controllers/labController.js";

import { protect, authorize } from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

const router = express.Router();

/* ================================
   🧪 LAB DASHBOARD ROUTES
================================ */

// 🧪 Get all lab tests
router.get(
  "/",
  protect,
  authorize("lab"),
  getLabTests
);

// 🔄 Update test status
router.put(
  "/:id/status",
  protect,
  authorize("lab"),
  updateTestStatus
);

// 📤 Upload report
router.post(
  "/:id/report",
  protect,
  authorize("lab"),
  upload.single("report"), // ✅ correct placement
  uploadReport
);

export default router;