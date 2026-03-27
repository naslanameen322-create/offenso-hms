import Appointment from '../models/Appointment.js';
import logger from '../config/logger.js';

// 📅 Create Appointment
export const createAppointment = async (req, res) => {
  try {
    const { doctorId, date, reason } = req.body;

    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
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

// 📄 Get My Appointments
export const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patient: req.user._id
    }).populate('doctor', 'name email');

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