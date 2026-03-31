import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import User from "../models/User.js";
import Appointment from "../models/Appointment.js";

const router = express.Router();


// 👤 GET PROFILE
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});


// ✏️ UPDATE PROFILE
router.put("/me", protect, async (req, res) => {
  try {
    const { height, weight, bloodGroup } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (height !== undefined) user.height = height;
    if (weight !== undefined) user.weight = weight;
    if (bloodGroup !== undefined) user.bloodGroup = bloodGroup;

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user,
    });

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});


// 📄 GET REPORTS (🔥 NEW)
router.get("/reports", protect, async (req, res) => {
  try {
    const reports = await Appointment.find({
      patient: req.user._id,
      reportUrl: { $exists: true, $ne: null }
    }).sort({ createdAt: -1 });

    res.json(reports);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});


export default router;