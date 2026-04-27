import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      default: null
    },

    date: {
      type: Date,
      default: null
    },

    time: String,

    reason: String,

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'rejected'], // 🔥 FIXED
      default: 'pending'
    },

    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },

    // 🩺 CONSULTATION
    diagnosis: String,
    code: String,
    medicines: [String],
    tests: [String],
    notes: String,

    nextVisitDate: {
      type: Date,
      default: null
    },

    consultedAt: Date,

    // 🧪 LAB
    testStatus: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending"
    },

    reports: [
      {
        url: String,
        name: String,
        uploadedAt: { type: Date, default: Date.now }
      }
    ],

    // 💊 PHARMACY
    medicineStatus: {
      type: String,
      enum: ["pending", "dispensed"],
      default: "pending"
    }

  },
  { timestamps: true }
);

export default mongoose.model('Appointment', appointmentSchema);