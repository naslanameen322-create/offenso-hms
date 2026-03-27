import express from 'express';
import { getPatientProfile } from '../controllers/patientController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

// 👤 Get Patient Profile
router.get('/profile', protect, authorizeRoles('patient'), getPatientProfile);

export default router;