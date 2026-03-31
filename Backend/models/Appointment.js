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
      ref: 'Doctor', // 🔥 IMPORTANT CHANGE
      required: true
    },

    date: {
      type: Date,
      required: true
    },

    reason: String,

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'rejected'],
      default: 'pending'
    },

    // 🔥 NEW FIELDS
    diagnosis: String,
    code: String,
    medicines: [String],
    tests: [String],
    notes: String,

    // 🔥 LAB FIELDS
    testStatus: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending"
    },

    reportUrl: String,
    medicineStatus: {
  type: String,
  enum: ["pending", "dispensed"],
  default: "pending"
},

  },
  { timestamps: true }
);

export default mongoose.model('Appointment', appointmentSchema);