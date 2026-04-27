import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    department: {
      type: String,
      required: true,
    },

    qualification: String,
    experience: String,
    bio: String,
    image: String,

    // 🔥 NEW: Availability Status
    status: {
      type: String,
      enum: ["available", "in_surgery", "on_leave"],
      default: "available",
    },

    // 🔥 NEW: Current surgery (if any)
    currentSurgery: {
      type: String, // e.g. "Appendix Surgery"
      default: null,
    },

    // 🔥 OPTIONAL: Leave tracking
    leaveUntil: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", doctorSchema);