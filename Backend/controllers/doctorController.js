import Appointment from '../models/Appointment.js';
import MedicalRecord from '../models/MedicalRecord.js';
import logger from '../config/logger.js';

// 📄 Get Doctor Appointments
export const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      doctor: req.user._id
    }).populate('patient', 'name email');

    logger.info({
      event: 'DOCTOR_VIEW_APPOINTMENTS',
      doctor: req.user.uniqueId
    });

    res.json(appointments);
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};

// 🧠 Add Diagnosis + Prescription + Tests
export const addMedicalRecord = async (req, res) => {
  try {
    const { patientId, diagnosis, code, prescription, tests } = req.body;
    console.log("TEST TYPE:", typeof req.body.tests);
console.log("TEST VALUE:", req.body.tests);

    const record = await MedicalRecord.create({
      patient: patientId,
      doctor: req.user._id,
      diagnosis: {
        name: diagnosis,
        code
      },
      prescription,
      tests
    });

    logger.info({
      event: 'MEDICAL_RECORD_CREATED',
      doctor: req.user.uniqueId,
      patient: patientId
    });

    res.status(201).json(record);
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};