import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    // 🔗 LINK TO USER (LOGIN SYSTEM)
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
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", doctorSchema);