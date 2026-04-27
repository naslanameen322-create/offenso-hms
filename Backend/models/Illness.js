import mongoose from "mongoose";

const illnessSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  code: {
    type: String,
    required: true,
    unique: true
  },

  category: String

}, { timestamps: true });

export default mongoose.model("Illness", illnessSchema);