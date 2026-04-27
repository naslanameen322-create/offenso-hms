import User from '../models/User.js';
import logger from '../config/logger.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

/* ================================
   🔑 GENERATE TOKEN
================================ */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "secret", {
    expiresIn: '7d'
  });
};

/* ================================
   🔐 GENERATE DEFAULT PASSWORD
================================ */
const generatePassword = () => {
  return Math.random().toString(36).slice(-8); // simple random
};

/* ================================
   📝 REGISTER USER (EMAIL BASED)
================================ */
export const registerUser = async (req, res) => {
  try {
    const { name, email, role } = req.body;

    logger.info({
      event: 'REGISTER_ATTEMPT',
      body: req.body
    });

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // 🔥 Generate default password
    const plainPassword = generatePassword();

    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const uniqueId = `${role}_${Math.random().toString(36).substring(2, 8)}`;

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      uniqueId
    });

    // 🔥 MOCK EMAIL (important for your project)
    console.log(`
    =========================
    EMAIL SENT TO USER
    Email: ${email}
    Password: ${plainPassword}
    =========================
    `);

    logger.info({
      event: 'USER_REGISTERED',
      userId: user.uniqueId
    });

    res.status(201).json({
      message: "User created. Check console for password.",
      email,
      role
    });

  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};

/* ================================
   🔐 LOGIN USER
================================ */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    logger.info({
      event: 'LOGIN_ATTEMPT',
      email
    });

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      logger.info({
        event: 'LOGIN_SUCCESS',
        userId: user.uniqueId
      });

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        uniqueId: user.uniqueId,
        token: generateToken(user._id)
      });
    } else {
      logger.warn({
        event: 'LOGIN_FAILED',
        email
      });

      res.status(401).json({ message: 'Invalid credentials' });
    }

  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};