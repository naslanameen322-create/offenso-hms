import express from 'express';
import dotenv from 'dotenv';
import cors from "cors";

import logger from './config/logger.js';
import connectDB from './config/db.js';

// ROUTES
import authRoutes from './routes/authRoutes.js';
import patientRoutes from './routes/patientRoutes.js';
import doctorRoutes from './routes/doctorRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import labRoutes from './routes/labRoutes.js';
import pharmacyRoutes from './routes/pharmacyRoutes.js';
import adminRoutes from "./routes/adminRoutes.js";
import illnessRoutes from "./routes/illnessRoutes.js";

dotenv.config();
connectDB();

const app = express();

/* ============================
   ✅ MIDDLEWARE
============================ */
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/* ============================
   🔍 LOGGER (OPTIONAL)
============================ */
app.use((req, res, next) => {
  logger.info({
    method: req.method,
    url: req.url,
    body: req.body
  });
  next();
});

/* ============================
   📁 STATIC FILES
============================ */
app.use("/uploads", express.static("uploads"));

/* ============================
   🚀 ROUTES
============================ */
app.use('/api/auth', authRoutes);
app.use('/api/patient', patientRoutes);
app.use('/api/doctor', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/lab', labRoutes);
app.use('/api/pharmacy', pharmacyRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/illness', illnessRoutes);

/* ============================
   🧪 TEST ROUTE
============================ */
app.get('/', (req, res) => {
  res.send('HMS API Running...');
});

/* ============================
   🟢 START SERVER
============================ */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});