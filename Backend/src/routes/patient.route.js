import { Router } from "express";
import {
  createPatient,
  getPatientsByDoctor,
  getPatientById,
  updatePatient,
  deletePatient,
  getAllPatients,
} from "../Controller/patient.controller.js";
import { verifyJWT } from "../middleware/authMiddleware.js";

const router = Router();

// Protected routes - requires authentication
router.post("/", verifyJWT, createPatient);
router.get("/doctor/patients", verifyJWT, getPatientsByDoctor);
router.get("/:patientId", verifyJWT, getPatientById);
router.put("/:patientId", verifyJWT, updatePatient);
router.delete("/:patientId", verifyJWT, deletePatient);

// Admin route
router.get("/", verifyJWT, getAllPatients);

export default router;
