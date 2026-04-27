import express from "express";
import { searchIllnesses } from "../controllers/illnessController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// 🔍 Search illnesses (Protected)
router.get("/", protect, searchIllnesses);

export default router;
