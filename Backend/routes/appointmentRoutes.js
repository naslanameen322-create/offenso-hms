import express from 'express';
import { createAppointment, getMyAppointments } from '../controllers/appointmentController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

// 📅 Book appointment (patient only)
router.post('/', protect, authorizeRoles('patient','op'), createAppointment);

// 📄 Get my appointments
router.get('/', protect, authorizeRoles('patient'), getMyAppointments);

export default router;