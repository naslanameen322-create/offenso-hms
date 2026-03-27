import express from 'express';
import { getPrescriptions, markAsDispensed } from '../controllers/pharmacyController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

// 💊 View prescriptions
router.get('/', protect, authorizeRoles('pharmacy'), getPrescriptions);

// 💊 Mark as dispensed
router.post('/dispense', protect, authorizeRoles('pharmacy'), markAsDispensed);

export default router;