// models/Doctor.js
import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: String,
    password: String,

    role: {
      type: String,
      default: "doctor",
    },

    department: {
      type: String,
      required: true,
    },

    qualification: String,
    experience: String,

    bio: {
      type: String,
    },

    image: String, // optional for frontend later
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", doctorSchema);