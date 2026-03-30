import express from 'express';
import {
  createAppointment,
  getMyAppointments,
  createGuestAppointment
} from '../controllers/appointmentController.js';

import { protect } from '../middlewares/authMiddleware.js'; // ✅ ADD THIS

const router = express.Router();

// 🔐 PROTECTED ROUTES
router.post('/', protect, createAppointment);     // ✅ FIXED
router.get('/', protect, getMyAppointments);      // ✅ FIXED

// 🌐 PUBLIC ROUTE
router.post('/guest', createGuestAppointment);

export default router;