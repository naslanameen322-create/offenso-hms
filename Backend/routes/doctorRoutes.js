// routes/doctorRoutes.js

import express from "express";
import {
  createDoctor,
  getAllDoctors,
  getDoctorById,
  getDepartments,
  getDoctorsByDepartment,
  deleteDoctor,
} from "../controllers/doctorController.js";

const router = express.Router();

router.post("/doctors", createDoctor);
router.get("/doctors", getDoctorsByDepartment); // with ?department=
router.get("/doctors/all", getAllDoctors);
router.get("/doctors/:id", getDoctorById);
router.get("/departments", getDepartments);
router.delete("/doctors/:id", deleteDoctor);

export default router;