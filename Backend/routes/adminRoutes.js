import express from "express";
import { getDoctors } from "../controllers/adminController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/doctors", protect, getDoctors);

export default router;