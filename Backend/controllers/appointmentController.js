import Appointment from '../models/Appointment.js';
import User from '../models/User.js';
import logger from '../config/logger.js';
import jwt from "jsonwebtoken";


// 📅 Create Appointment (LOGGED-IN USERS)
export const createAppointment = async (req, res) => {
  try {
    const { doctorId, date, reason } = req.body;

    if (!doctorId || !date) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId, // ✅ doctor = Doctor._id
      date,
      reason
    });

    logger.info({
      event: 'APPOINTMENT_CREATED',
      patient: req.user.uniqueId,
      doctor: doctorId
    });

    res.status(201).json(appointment);

  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};


// 🔥 GUEST BOOKING (SIGNUP + APPOINTMENT)
export const createGuestAppointment = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      age,
      sex,
      doctorId,
      date,
      reason
    } = req.body;

    if (!name || !email || !password || !doctorId || !date) {
      return res.status(400).json({
        message: "Missing required fields"
      });
    }

    if (!doctorId || doctorId.length !== 24) {
      return res.status(400).json({
        message: "Invalid doctor ID"
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists. Please login."
      });
    }

    const uniqueId = `PAT-${Date.now()}`;

    const user = await User.create({
      name,
      email,
      password,
      phone,
      age,
      sex,
      role: "patient",
      uniqueId
    });

    const appointment = await Appointment.create({
      patient: user._id,
      doctor: doctorId,
      date,
      reason
    });

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "7d" }
    );

    logger.info({
      event: 'GUEST_APPOINTMENT_CREATED',
      patient: user.uniqueId,
      doctor: doctorId
    });

    res.status(201).json({
      message: "Account + Appointment created",
      user,
      token,
      appointment
    });

  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};


// 📄 Get My Appointments (🔥 FIXED POPULATE)
export const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patient: req.user._id
    })
      .populate({
        path: "doctor",
        select: "department",
        populate: {
          path: "user",
          select: "name"
        }
      });

    logger.info({
      event: 'VIEW_APPOINTMENTS',
      userId: req.user.uniqueId
    });

    res.json(appointments);

  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};