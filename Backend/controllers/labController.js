import Appointment from "../models/Appointment.js";

// 🧪 GET ALL LAB TEST REQUESTS
export const getLabTests = async (req, res) => {
  try {
    const tests = await Appointment.find({
      tests: { $exists: true, $ne: [] }
    })
      .populate("patient", "name")
      .populate("doctor", "name department");

    res.json(tests);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// 🔄 UPDATE TEST STATUS
export const updateTestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Not found" });
    }

    appointment.testStatus = status; // pending / in-progress / completed

    await appointment.save();

    res.json(appointment);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// 📤 UPLOAD REPORT (SIMPLE VERSION)
export const uploadReport = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Not found" });
    }

    // 🔥 FILE PATH
    appointment.reportUrl = req.file.path;
    appointment.testStatus = "completed";

    await appointment.save();

    res.json({
      message: "Report uploaded successfully",
      file: req.file.path
    });
 console.log("FILE:", req.file);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};