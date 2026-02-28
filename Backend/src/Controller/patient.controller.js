import { Patient } from "../models/patientl.model.js";
import { User } from "../models/user.model.js";

// Create Patient
export const createPatient = async (req, res) => {
  try {
    const { name, age, gender, contact } = req.body;
    const createdBy = req.user.userId;

    // Validate fields
    if (!name || !age || !gender || !contact) {
      return res.status(400).json({
        message: "Name, Age, Gender and Contact are required",
      });
    }

    // Check if user (doctor) exists
    const doctor = await User.findById(createdBy);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // Create new patient
    const newPatient = new Patient({
      name,
      age,
      gender,
      contact,
      createdBy,
    });

    await newPatient.save();

    return res.status(201).json({
      message: "Patient created successfully",
      patient: newPatient,
    });
  } catch (error) {
    console.error("Create Patient Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get All Patients by Doctor
export const getPatientsByDoctor = async (req, res) => {
  try {
    const doctorId = req.user.userId;

    const patients = await Patient.find({ createdBy: doctorId }).populate(
      "createdBy",
      "name email"
    );

    return res.status(200).json({
      message: "Patients retrieved successfully",
      patients,
    });
  } catch (error) {
    console.error("Get Patients Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get Single Patient
export const getPatientById = async (req, res) => {
  try {
    const { patientId } = req.params;

    const patient = await Patient.findById(patientId).populate(
      "createdBy",
      "name email"
    );

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    return res.status(200).json({
      message: "Patient retrieved successfully",
      patient,
    });
  } catch (error) {
    console.error("Get Patient Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Update Patient
export const updatePatient = async (req, res) => {
  try {
    const { patientId } = req.params;
    const { name, age, gender, contact } = req.body;

    const patient = await Patient.findByIdAndUpdate(
      patientId,
      { name, age, gender, contact },
      { new: true }
    ).populate("createdBy", "name email");

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    return res.status(200).json({
      message: "Patient updated successfully",
      patient,
    });
  } catch (error) {
    console.error("Update Patient Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Delete Patient
export const deletePatient = async (req, res) => {
  try {
    const { patientId } = req.params;

    const patient = await Patient.findByIdAndDelete(patientId);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    return res.status(200).json({
      message: "Patient deleted successfully",
    });
  } catch (error) {
    console.error("Delete Patient Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get All Patients (Admin)
export const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find().populate("createdBy", "name email");

    return res.status(200).json({
      message: "All patients retrieved successfully",
      patients,
    });
  } catch (error) {
    console.error("Get All Patients Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
