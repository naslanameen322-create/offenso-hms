import express from "express";
import {
  getLabTests,
  updateTestStatus,
  uploadReport
} from "../controllers/labController.js";

import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

const router = express.Router();

// 🧪 Get tests
router.get("/", protect, authorizeRoles("lab"), getLabTests);

// 🔄 Update status
router.put("/:id/status", protect, authorizeRoles("lab"), updateTestStatus);

// 📤 Upload report (ONLY ONE ROUTE)
router.post(
  "/:id/report",
  protect,
  authorizeRoles("lab"),
  upload.single("report"), // 🔥 MUST BE HERE
  uploadReport
);

export default router;