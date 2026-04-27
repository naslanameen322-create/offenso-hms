import User from '../models/User.js';
import logger from '../config/logger.js';
import Appointment from "../models/Appointment.js";
import bcrypt from "bcryptjs";

/* ================================
   👤 GET PATIENT PROFILE
================================ */
export const getPatientProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');

    logger.info({
      event: 'PATIENT_PROFILE_VIEW',
      userId: user.uniqueId
    });

    // 🔥 RETURN FULL USER DATA
    res.json(user);

  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};

/* ================================
   ✏️ UPDATE PATIENT PROFILE
================================ */
export const updatePatientProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.phone = req.body.phone || user.phone;
    user.age = req.body.age || user.age;
    user.sex = req.body.sex || user.sex;
    user.height = req.body.height || user.height;
    user.weight = req.body.weight || user.weight;
    user.bloodGroup = req.body.bloodGroup || user.bloodGroup;

    await user.save();

    logger.info({
      event: 'PATIENT_PROFILE_UPDATED',
      userId: user.uniqueId
    });

    res.json({ message: "Profile updated successfully" });

  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};

/* ================================
   🔐 CHANGE PASSWORD
================================ */
export const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id);

    const isMatch = await user.matchPassword(oldPassword);

    if (!isMatch) {
      return res.status(400).json({
        message: "Old password is incorrect"
      });
    }

    // 🔥 Will be hashed by schema
    user.password = newPassword;
    await user.save();

    logger.info({
      event: 'PASSWORD_CHANGED',
      userId: user.uniqueId
    });

    res.json({ message: "Password updated successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================================
   📄 GET PATIENT REPORTS
================================ */
export const getPatientReports = async (req, res) => {
  try {
    const reports = await Appointment.find({
      patient: req.user._id,
      reportUrl: { $exists: true, $ne: null }
    }).sort({ createdAt: -1 });

    logger.info({
      event: 'PATIENT_REPORTS_VIEW',
      userId: req.user.uniqueId
    });

    res.json(reports);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};