import User from "../models/User.js";
import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";

///////////////////////////////////////////////////////////
// 📊 DASHBOARD STATS
///////////////////////////////////////////////////////////
export const getAdminStats = async (req, res) => {
  try {
    const totalPatients = await User.countDocuments({ role: "patient" });
    const totalDoctors = await User.countDocuments({ role: "doctor" });

    const totalAppointments = await Appointment.countDocuments();

    const pendingTests = await Appointment.countDocuments({
      testStatus: { $in: ["pending", "in-progress"] }
    });

    const pendingMedicines = await Appointment.countDocuments({
      medicineStatus: "pending"
    });

    res.json({
      totalPatients,
      totalDoctors,
      totalAppointments,
      pendingTests,
      pendingMedicines
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

///////////////////////////////////////////////////////////
// 👥 USERS MANAGEMENT
///////////////////////////////////////////////////////////
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = role;
    await user.save();

    res.json({ message: "Role updated", user });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

///////////////////////////////////////////////////////////
// 🩺 DOCTOR MANAGEMENT
///////////////////////////////////////////////////////////
export const getAllDoctorsAdmin = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate("user", "name email");
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteDoctorAdmin = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    await User.findByIdAndDelete(doctor.user);
    await doctor.deleteOne();

    res.json({ message: "Doctor deleted" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

///////////////////////////////////////////////////////////
// 📅 ALL APPOINTMENTS
///////////////////////////////////////////////////////////
export const getAllAppointmentsAdmin = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient", "name email")
      .populate("doctor", "name department");

    res.json(appointments);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

///////////////////////////////////////////////////////////
// 🧪 LAB MONITORING
///////////////////////////////////////////////////////////
export const getLabOverview = async (req, res) => {
  try {
    const tests = await Appointment.find({
      tests: { $exists: true, $ne: [] }
    });

    res.json(tests);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

///////////////////////////////////////////////////////////
// 💊 PHARMACY MONITORING
///////////////////////////////////////////////////////////
export const getPharmacyOverview = async (req, res) => {
  try {
    const meds = await Appointment.find({
      medicines: { $exists: true, $ne: [] }
    });

    res.json(meds);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

///////////////////////////////////////////////////////////
// 📈 ANALYTICS & TRENDS
///////////////////////////////////////////////////////////
export const getDiseaseTrends = async (req, res) => {
  try {
    const trends = await Appointment.aggregate([
      { $match: { status: "completed" } },
      {
        $group: {
          _id: { code: "$code", diagnosis: "$diagnosis" },
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          code: "$_id.code",
          diagnosis: "$_id.diagnosis",
          count: 1
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.json(trends);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

///////////////////////////////////////////////////////////
// 🔍 DRILL-DOWN: PATIENTS BY DISEASE
///////////////////////////////////////////////////////////
export const getPatientsByDisease = async (req, res) => {
  try {
    const { code } = req.query;

    if (!code) {
      return res.status(400).json({ message: "Medical code is required" });
    }

    const appointments = await Appointment.find({
      code: code,
      status: "completed"
    })
      .populate("patient", "name email phone")
      .populate({
        path: "doctor",
        populate: { path: "user", select: "name" }
      })
      .sort({ createdAt: -1 });

    res.json(appointments);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};