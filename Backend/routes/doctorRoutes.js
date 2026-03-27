import express from 'express';
import { getDoctorAppointments, addMedicalRecord } from '../controllers/doctorController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

// 📄 View appointments
router.get('/appointments', protect, authorizeRoles('doctor'), getDoctorAppointments);

// 🧠 Add medical record
router.post('/record', protect, authorizeRoles('doctor'), addMedicalRecord);

export default router;