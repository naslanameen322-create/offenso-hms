import User from '../models/User.js';
import logger from '../config/logger.js';

// 👤 Get Patient Profile
export const getPatientProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');

    logger.info({
      event: 'PATIENT_PROFILE_VIEW',
      userId: user.uniqueId
    });

    res.json({
      name: user.name,
      email: user.email,
      role: user.role,
      uniqueId: user.uniqueId,
      createdAt: user.createdAt
    });
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};