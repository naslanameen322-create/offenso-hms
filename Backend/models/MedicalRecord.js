import mongoose from "mongoose";

const medicalRecordSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    diagnosis: {
      name: String,
      code: String,
    },

    prescription: [
      {
        medicine: String,
        dosage: String,
        status: {
          type: String,
          enum: ["pending", "dispensed"],
          default: "pending",
        },
      },
    ],

    tests: [
      {
        testType: {
          type: String,
        },
        status: {
          type: String,
          enum: ["pending", "completed"],
          default: "pending",
        },
        reportUrl: String,
      },
    ],
  },
  { timestamps: true }
);

const MedicalRecord = mongoose.model("MedicalRecord", medicalRecordSchema);

export default MedicalRecord;