import User from '../models/User.js';
import logger from '../config/logger.js';
import jwt from 'jsonwebtoken';

// 🔑 Generate Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });
};

// 📝 Register User
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // 🔍 Log user input (important for your project)
    logger.info({
      event: 'REGISTER_ATTEMPT',
      body: req.body
    });

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const uniqueId = `${role}_${Math.random().toString(36).substring(2, 8)}`;

    const user = await User.create({
      name,
      email,
      password,
      role,
      uniqueId
    });

    logger.info({
      event: 'USER_REGISTERED',
      userId: user.uniqueId
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      uniqueId: user.uniqueId,
      token: generateToken(user._id)
    });
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};

// 🔐 Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔍 Log login attempt
    logger.info({
      event: 'LOGIN_ATTEMPT',
      email,
      password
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