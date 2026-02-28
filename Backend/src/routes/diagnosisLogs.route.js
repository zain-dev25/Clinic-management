import { Router } from "express";
import {
  createDiagnosisLog,
  getAllDiagnosisLogs,
  getDiagnosisLogsByPatient,
  getDiagnosisLogById,
  updateDiagnosisLog,
  deleteDiagnosisLog,
  getDiagnosisLogsByRiskLevel,
} from "../Controller/diagnosisLogs.controller.js";
import { verifyJWT } from "../middleware/authMiddleware.js";

const router = Router();

// Protected routes - requires authentication
router.post("/", verifyJWT, createDiagnosisLog);
router.get("/patient/:patientId", verifyJWT, getDiagnosisLogsByPatient);
router.get("/riskLevel/:riskLevel", verifyJWT, getDiagnosisLogsByRiskLevel);
router.get("/:diagnosisLogId", verifyJWT, getDiagnosisLogById);
router.put("/:diagnosisLogId", verifyJWT, updateDiagnosisLog);
router.delete("/:diagnosisLogId", verifyJWT, deleteDiagnosisLog);

// Admin route
router.get("/", verifyJWT, getAllDiagnosisLogs);

export default router;
