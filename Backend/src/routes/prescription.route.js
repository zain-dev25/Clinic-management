import { Router } from "express";
import {
  createPrescription,
  getAllPrescriptions,
  getPrescriptionsByDoctor,
  getPrescriptionsByPatient,
  getPrescriptionById,
  updatePrescription,
  deletePrescription,
} from "../Controller/prescription.controller.js";
import { verifyJWT } from "../middleware/authMiddleware.js";

const router = Router();

// Protected routes - requires authentication
router.post("/", verifyJWT, createPrescription);
router.get("/doctor/prescriptions", verifyJWT, getPrescriptionsByDoctor);
router.get("/patient/:patientId", verifyJWT, getPrescriptionsByPatient);
router.get("/:prescriptionId", verifyJWT, getPrescriptionById);
router.put("/:prescriptionId", verifyJWT, updatePrescription);
router.delete("/:prescriptionId", verifyJWT, deletePrescription);

// Admin route
router.get("/", verifyJWT, getAllPrescriptions);

export default router;
