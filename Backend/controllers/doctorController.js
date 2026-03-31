import Doctor from "../models/Doctor.js";
import User from "../models/User.js";
import Appointment from "../models/Appointment.js";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";


// 🟢 CREATE DOCTOR (ADMIN)
export const createDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      department,
      qualification,
      experience,
      bio,
    } = req.body;

    // 🔍 check if user exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 🔐 hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 👤 create USER (login)
    const user = await User.create({
      name,
      email,
      password: hashedPassword, // ✅ FIXED
      role: "doctor",
      uniqueId: `DOC-${Date.now()}`
    });

    // 🩺 create DOCTOR profile
    const doctor = await Doctor.create({
      user: user._id,
      name,
      department,
      qualification,
      experience,
      bio,
    });

    res.status(201).json({
      message: "Doctor created successfully",
      doctor,
      user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 🔵 GET ALL DOCTORS
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find()
      .populate("user", "name email");

    res.json(doctors);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 🟣 GET SINGLE DOCTOR
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id)
      .populate("user", "name email");

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.json(doctor);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 🟡 GET UNIQUE DEPARTMENTS
export const getDepartments = async (req, res) => {
  try {
    const departments = await Doctor.distinct("department");
    res.json(departments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 🔴 GET DOCTORS BY DEPARTMENT
export const getDoctorsByDepartment = async (req, res) => {
  try {
    const { department } = req.query;

    if (!department) {
      return res.status(400).json({ message: "Department is required" });
    }

    const doctors = await Doctor.find({ department })
      .populate("user", "name");

    const formatted = doctors.map((doc) => ({
      _id: doc._id,
      name: doc.user?.name,
      department: doc.department
    }));

    res.json(formatted);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ⚫ DELETE DOCTOR
export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    await User.findByIdAndDelete(doctor.user);
    await doctor.deleteOne();

    res.json({ message: "Doctor deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


///////////////////////////////////////////////////////////
// 🔥 DOCTOR DASHBOARD FEATURES
///////////////////////////////////////////////////////////


// 🟢 GET DOCTOR APPOINTMENTS

export const getDoctorAppointments = async (req, res) => {
  try {
    console.log("REQ USER:", req.user);

    // 🛑 SAFETY CHECK
    if (!req.user || !req.user._id) {
      console.log("❌ No user in request");
      return res.status(401).json({ message: "Unauthorized" });
    }

    const doctor = await Doctor.findOne({
      user: req.user._id
    });

    console.log("DOCTOR FOUND:", doctor);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor profile not found"
      });
    }

    const appointments = await Appointment.find({
      doctor: doctor._id
    }).populate("patient", "name email");

    console.log("APPOINTMENTS:", appointments);

    return res.json(appointments);

  } catch (err) {
    console.error("🔥 FULL ERROR:", err); // IMPORTANT
    return res.status(500).json({ message: err.message });
  }
};

// 🔵 UPDATE APPOINTMENT STATUS
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const appt = await Appointment.findById(req.params.id);

    if (!appt) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    appt.status = status;
    await appt.save();

    res.json(appt);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// 🔥 SUBMIT DOCTOR REPORT
export const submitReport = async (req, res) => {
  try {
    const { diagnosis, code, medicines, tests, notes } = req.body;

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    appointment.diagnosis = diagnosis;
    appointment.code = code;
    appointment.medicines = medicines
      ? medicines.split(",").map((m) => m.trim())
      : [];

    appointment.tests = tests
      ? tests.split(",").map((t) => t.trim())
      : [];

    appointment.notes = notes;
    appointment.status = "completed";

    await appointment.save();

    res.json({
      message: "Report submitted successfully",
      appointment
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
