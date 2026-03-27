import express from 'express';
import { getPendingTests, uploadReport } from '../controllers/labController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = express.Router();

// 🧪 View pending tests
router.get('/', protect, authorizeRoles('lab'), getPendingTests);

// 📤 Upload report
router.post('/upload', protect, authorizeRoles('lab'), upload.single('file'), uploadReport);

export default router;