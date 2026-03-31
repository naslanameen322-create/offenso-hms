import Appointment from "../models/Appointment.js";

// 💊 GET ALL PRESCRIPTIONS
export const getPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Appointment.find({
      medicines: { $exists: true, $ne: [] }
    })
      .populate("patient", "name")
      .populate("doctor", "name department");

    res.json(prescriptions);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// 🔄 MARK AS DISPENSED
export const markDispensed = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Not found" });
    }

    appointment.medicineStatus = "dispensed";

    await appointment.save();

    res.json({
      message: "Medicines dispensed",
      appointment
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};