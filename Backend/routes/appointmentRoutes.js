import express from "express";
import {
  createAppointment,
  createGuestAppointment,
  getMyAppointments,
  getAppointmentById,
  getPendingAppointments,
  acceptAppointment,
  rejectAppointment
} from "../controllers/appointmentController.js";

import { protect, authorize } from "../middlewares/authMiddleware.js";

const router = express.Router();

/* ================================
   🌐 PUBLIC ROUTE
================================ */

// 🔥 Guest booking (NO LOGIN)
router.post("/guest", createGuestAppointment);

/* ================================
   👤 PATIENT ROUTES
================================ */

// 🔐 Create appointment (logged-in user)
router.post("/", protect, createAppointment);

// 🔐 Get my appointments
router.get("/", protect, getMyAppointments);

// 🔐 Get single appointment detail (PATIENT)
router.get("/:id", protect, getAppointmentById);

/* ================================
   🏥 OP ROUTES
================================ */

// 🔐 Get pending appointments
router.get(
  "/op/appointments",
  protect,
  authorize("op"),
  getPendingAppointments
);

// 🔐 Accept + assign doctor + date + time
router.put(
  "/op/accept/:id",
  protect,
  authorize("op"),
  acceptAppointment
);

// 🔐 Reject appointment
router.put(
  "/op/reject/:id",
  protect,
  authorize("op"),
  rejectAppointment
);

export default router;