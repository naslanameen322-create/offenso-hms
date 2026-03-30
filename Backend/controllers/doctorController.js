// controllers/doctorController.js

import Doctor from "../models/Doctor.js";


// 🟢 CREATE DOCTOR (Admin only)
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

    const doctor = await Doctor.create({
      name,
      email,
      password, // ⚠️ later hash this
      department,
      qualification,
      experience,
      bio,
    });

    res.status(201).json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 🔵 GET ALL DOCTORS
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().select("-password");
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 🟣 GET SINGLE DOCTOR
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).select("-password");

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 🟡 GET UNIQUE DEPARTMENTS (IMPORTANT)
export const getDepartments = async (req, res) => {
  try {
    const departments = await Doctor.distinct("department");

    res.json(departments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 🔴 GET DOCTORS BY DEPARTMENT (FOR DROPDOWN)
export const getDoctorsByDepartment = async (req, res) => {
  try {
    const { department } = req.query;

    if (!department) {
      return res.status(400).json({ message: "Department is required" });
    }

    const doctors = await Doctor.find({ department }).select("name _id");

    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ⚫ DELETE DOCTOR (optional admin feature)
export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.json({ message: "Doctor deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};