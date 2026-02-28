import { Router } from "express";
import userRouter from "./user.route.js";
import patientRouter from "./patient.route.js";
import appointmentRouter from "./appointment.route.js";
import prescriptionRouter from "./prescription.route.js";
import diagnosisLogsRouter from "./diagnosisLogs.route.js";

const router = Router()

// Clinic Management Routes
router.use("/api/v1/users", userRouter)
router.use("/api/v1/patients", patientRouter)
router.use("/api/v1/appointments", appointmentRouter)
router.use("/api/v1/prescriptions", prescriptionRouter)
router.use("/api/v1/diagnosis-logs", diagnosisLogsRouter)



export default router;