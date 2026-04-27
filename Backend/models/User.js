import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ['patient', 'doctor', 'op', 'lab', 'pharmacy', 'admin'],
      default: 'patient'
    },

    // 🔥 Auto-generate unique ID
    uniqueId: {
      type: String,
      unique: true,
      default: function () {
        return `${this.role}_${Math.random().toString(36).substring(2, 8)}`;
      }
    },

    /* ================================
       🧑 PATIENT PROFILE FIELDS
    ================================ */
    phone: String,

    age: Number,

    sex: {
      type: String,
      enum: ['male', 'female', 'other']
    },

    height: Number,

    weight: Number,

    bloodGroup: String
  },
  { timestamps: true }
);

/* ================================
   🔐 PASSWORD HASHING (FIXED)
================================ */
userSchema.pre('save', async function () {
  // Skip if password not modified
  if (!this.isModified('password')) return;

  // 🔥 Prevent double hashing
  if (
    this.password.startsWith('$2a$') ||
    this.password.startsWith('$2b$')
  ) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

/* ================================
   🔑 MATCH PASSWORD (LOGIN)
================================ */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;