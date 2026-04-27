import Appointment from '../models/Appointment.js';
import User from '../models/User.js';
import logger from '../config/logger.js';
import jwt from "jsonwebtoken";

/* ================================
   🔑 GENERATE TOKEN
================================ */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "secret", {
    expiresIn: "7d"
  });
};

/* ================================
   🔐 GENERATE DEFAULT PASSWORD
================================ */
const generatePassword = () => {
  return Math.random().toString(36).slice(-8);
};

/* ================================
   📅 CREATE APPOINTMENT (LOGGED-IN USER)
================================ */
export const createAppointment = async (req, res) => {
  try {
    const { reason } = req.body;

    const appointment = await Appointment.create({
      patient: req.user._id,
      reason,
      status: "pending"
    });

    logger.info({
      event: 'APPOINTMENT_CREATED',
      patient: req.user.uniqueId
    });

    res.status(201).json(appointment);

  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};

/* ================================
   🔥 GUEST BOOKING
================================ */
export const createGuestAppointment = async (req, res) => {
  try {
    const { name, email, phone, age, sex, reason } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Missing required fields"
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists. Please login."
      });
    }

    const plainPassword = generatePassword();
    const uniqueId = `PAT-${Date.now()}`;

    const user = await User.create({
      name,
      email,
      password: plainPassword,
      phone,
      age,
      sex,
      role: "patient",
      uniqueId
    });

    const appointment = await Appointment.create({
      patient: user._id,
      reason,
      status: "pending"
    });

    console.log(`
=========================
NEW PATIENT CREATED
Email: ${email}
Password: ${plainPassword}
=========================
`);

    const token = generateToken(user._id);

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

/* ================================
   📄 GET MY APPOINTMENTS
================================ */
export const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patient: req.user._id
    }).populate({
      path: "doctor",
      populate: {
        path: "user",
        select: "name"
      }
    });

    console.log("PATIENT APPOINTMENTS:", appointments);

    res.json(appointments);

  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

/* ================================
   📄 GET SINGLE APPOINTMENT (PATIENT)
================================ */
export const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patient: req.user._id
    }).populate({
      path: "doctor",
      populate: {
        path: "user",
        select: "name"
      }
    });

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================================
   🏥 OP: GET PENDING
================================ */
export const getPendingAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ status: "pending" })
      .populate("patient", "name email")
      .sort({ createdAt: -1 });

    res.json(appointments);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================================
   ✅ OP: ACCEPT + ASSIGN
================================ */
export const acceptAppointment = async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;

    if (!doctorId || !date || !time) {
      return res.status(400).json({
        message: "Doctor, date and time are required"
      });
    }

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    // 🔥 FIXED STATUS
    appointment.status = "confirmed";

    appointment.doctor = doctorId;
    appointment.date = date;
    appointment.time = time;
    appointment.assignedBy = req.user._id;

    await appointment.save();

    res.json({
      message: "Appointment confirmed",
      appointment
    });

  } catch (error) {
    console.error("ACCEPT ERROR:", error); // 🔥 DEBUG
    res.status(500).json({ message: error.message });
  }
};

/* ================================
   ❌ OP: REJECT
================================ */
export const rejectAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    appointment.status = "rejected";
    appointment.assignedBy = req.user._id;

    await appointment.save();

    res.json({
      message: "Appointment rejected"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};