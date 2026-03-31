import User from '../models/User.js';
import logger from '../config/logger.js';
import Appointment from "../models/Appointment.js";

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


// 📄 GET PATIENT REPORTS
export const getPatientReports = async (req, res) => {
  try {
    const reports = await Appointment.find({
      patient: req.user._id,
      reportUrl: { $exists: true, $ne: null } // 🔥 ONLY REPORTS
    }).sort({ createdAt: -1 });

    console.log("REPORTS:", reports); // 🔥 DEBUG

    res.json(reports);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};