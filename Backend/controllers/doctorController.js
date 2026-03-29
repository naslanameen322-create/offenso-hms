import Appointment from "../models/Appointment.js";
import MedicalRecord from "../models/MedicalRecord.js";
import logger from "../config/logger.js";

// 📄 Get Doctor Appointments
export const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      doctor: req.user._id,
    }).populate("patient", "name email");

    res.json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 🧠 Add Medical Record
export const addMedicalRecord = async (req, res) => {
  try {
    console.log("BODY:", req.body); // DEBUG

    const { patientId, diagnosis, code, prescription, tests } = req.body;

    if (!patientId) {
      return res.status(400).json({ message: "Patient required" });
    }

    const record = await MedicalRecord.create({
      patient: patientId,
      doctor: req.user._id,
      diagnosis: {
        name: diagnosis,
        code,
      },
      prescription: prescription || [],
      tests: tests || [],
    });

    logger.info({
      event: "MEDICAL_RECORD_CREATED",
      doctor: req.user.uniqueId,
      patient: patientId,
    });

    res.status(201).json(record);
  } catch (error) {
    console.error(error); // IMPORTANT
    res.status(500).json({ message: error.message });
  }
};