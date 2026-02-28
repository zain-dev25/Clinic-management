import { Router } from "express";
import {
  createAppointment,
  getAllAppointments,
  getAppointmentsByDoctor,
  getAppointmentsByPatient,
  getAppointmentById,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment,
} from "../Controller/appointment.controller.js";
import { verifyJWT } from "../middleware/authMiddleware.js";

const router = Router();

// Protected routes - requires authentication
router.post("/", verifyJWT, createAppointment);
router.get("/doctor/appointments", verifyJWT, getAppointmentsByDoctor);
router.get("/patient/:patientId", verifyJWT, getAppointmentsByPatient);
router.get("/:appointmentId", verifyJWT, getAppointmentById);
router.put("/:appointmentId", verifyJWT, updateAppointment);
router.patch("/:appointmentId/status", verifyJWT, updateAppointmentStatus);
router.delete("/:appointmentId", verifyJWT, deleteAppointment);

// Admin route
router.get("/", verifyJWT, getAllAppointments);

export default router;
