import { Prescription } from "../models/prescriptions.model.js";
import { Patient } from "../models/patientl.model.js";
import { User } from "../models/user.model.js";

// Create Prescription
export const createPrescription = async (req, res) => {
  try {
    const { patientId, doctorId, medicines, instructions } = req.body;

    // Validate fields
    if (!patientId || !doctorId || !medicines || !instructions) {
      return res.status(400).json({
        message: "Patient ID, Doctor ID, Medicines and Instructions are required",
      });
    }

    // Validate medicines array
    if (!Array.isArray(medicines) || medicines.length === 0) {
      return res.status(400).json({
        message: "Medicines must be a non-empty array",
      });
    }

    // Check if patient exists
    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    // Check if doctor exists
    const doctor = await User.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // Create new prescription
    const newPrescription = new Prescription({
      patientId,
      doctorId,
      medicines,
      instructions,
    });

    await newPrescription.save();

    return res.status(201).json({
      message: "Prescription created successfully",
      prescription: newPrescription,
    });
  } catch (error) {
    console.error("Create Prescription Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get All Prescriptions
export const getAllPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find()
      .populate("patientId", "name contact age")
      .populate("doctorId", "name email");

    return res.status(200).json({
      message: "Prescriptions retrieved successfully",
      prescriptions,
    });
  } catch (error) {
    console.error("Get Prescriptions Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get Prescriptions by Doctor
export const getPrescriptionsByDoctor = async (req, res) => {
  try {
    const doctorId = req.user.userId;

    const prescriptions = await Prescription.find({ doctorId })
      .populate("patientId", "name contact age")
      .populate("doctorId", "name email");

    return res.status(200).json({
      message: "Doctor prescriptions retrieved successfully",
      prescriptions,
    });
  } catch (error) {
    console.error("Get Doctor Prescriptions Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get Prescriptions by Patient
export const getPrescriptionsByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;

    const prescriptions = await Prescription.find({ patientId })
      .populate("patientId", "name contact age")
      .populate("doctorId", "name email");

    return res.status(200).json({
      message: "Patient prescriptions retrieved successfully",
      prescriptions,
    });
  } catch (error) {
    console.error("Get Patient Prescriptions Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get Single Prescription
export const getPrescriptionById = async (req, res) => {
  try {
    const { prescriptionId } = req.params;

    const prescription = await Prescription.findById(prescriptionId)
      .populate("patientId", "name contact age")
      .populate("doctorId", "name email");

    if (!prescription) {
      return res.status(404).json({ message: "Prescription not found" });
    }

    return res.status(200).json({
      message: "Prescription retrieved successfully",
      prescription,
    });
  } catch (error) {
    console.error("Get Prescription Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Update Prescription
export const updatePrescription = async (req, res) => {
  try {
    const { prescriptionId } = req.params;
    const { medicines, instructions } = req.body;

    // Validate medicines array if provided
    if (medicines && (!Array.isArray(medicines) || medicines.length === 0)) {
      return res.status(400).json({
        message: "Medicines must be a non-empty array",
      });
    }

    const prescription = await Prescription.findByIdAndUpdate(
      prescriptionId,
      { medicines, instructions },
      { new: true }
    )
      .populate("patientId", "name contact age")
      .populate("doctorId", "name email");

    if (!prescription) {
      return res.status(404).json({ message: "Prescription not found" });
    }

    return res.status(200).json({
      message: "Prescription updated successfully",
      prescription,
    });
  } catch (error) {
    console.error("Update Prescription Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Delete Prescription
export const deletePrescription = async (req, res) => {
  try {
    const { prescriptionId } = req.params;

    const prescription = await Prescription.findByIdAndDelete(prescriptionId);

    if (!prescription) {
      return res.status(404).json({ message: "Prescription not found" });
    }

    return res.status(200).json({
      message: "Prescription deleted successfully",
    });
  } catch (error) {
    console.error("Delete Prescription Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
