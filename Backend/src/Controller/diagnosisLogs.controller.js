import { DiagnosisLogs } from "../models/diagnosisLogs.model.js";
import { Patient } from "../models/patientl.model.js";

// Create Diagnosis Log
export const createDiagnosisLog = async (req, res) => {
  try {
    const { patientId, symptoms, aiResponse, riskLevel } = req.body;

    // Validate fields
    if (!patientId || !symptoms || !aiResponse || !riskLevel) {
      return res.status(400).json({
        message:
          "Patient ID, Symptoms, AI Response and Risk Level are required",
      });
    }

    // Validate risk level
    const validRiskLevels = ["low", "medium", "high"];
    if (!validRiskLevels.includes(riskLevel)) {
      return res.status(400).json({
        message: "Risk level must be: low, medium, or high",
      });
    }

    // Check if patient exists
    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    // Create new diagnosis log
    const newDiagnosisLog = new DiagnosisLogs({
      patientId,
      symptoms,
      aiResponse,
      riskLevel,
    });

    await newDiagnosisLog.save();

    return res.status(201).json({
      message: "Diagnosis log created successfully",
      diagnosisLog: newDiagnosisLog,
    });
  } catch (error) {
    console.error("Create Diagnosis Log Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get All Diagnosis Logs
export const getAllDiagnosisLogs = async (req, res) => {
  try {
    const diagnosisLogs = await DiagnosisLogs.find().populate(
      "patientId",
      "name contact age"
    );

    return res.status(200).json({
      message: "Diagnosis logs retrieved successfully",
      diagnosisLogs,
    });
  } catch (error) {
    console.error("Get Diagnosis Logs Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get Diagnosis Logs by Patient
export const getDiagnosisLogsByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;

    // Check if patient exists
    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    const diagnosisLogs = await DiagnosisLogs.find({ patientId }).populate(
      "patientId",
      "name contact age"
    );

    return res.status(200).json({
      message: "Patient diagnosis logs retrieved successfully",
      diagnosisLogs,
    });
  } catch (error) {
    console.error("Get Patient Diagnosis Logs Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get Single Diagnosis Log
export const getDiagnosisLogById = async (req, res) => {
  try {
    const { diagnosisLogId } = req.params;

    const diagnosisLog = await DiagnosisLogs.findById(diagnosisLogId).populate(
      "patientId",
      "name contact age"
    );

    if (!diagnosisLog) {
      return res.status(404).json({ message: "Diagnosis log not found" });
    }

    return res.status(200).json({
      message: "Diagnosis log retrieved successfully",
      diagnosisLog,
    });
  } catch (error) {
    console.error("Get Diagnosis Log Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Update Diagnosis Log
export const updateDiagnosisLog = async (req, res) => {
  try {
    const { diagnosisLogId } = req.params;
    const { symptoms, aiResponse, riskLevel } = req.body;

    // Validate risk level if provided
    if (riskLevel) {
      const validRiskLevels = ["low", "medium", "high"];
      if (!validRiskLevels.includes(riskLevel)) {
        return res.status(400).json({
          message: "Risk level must be: low, medium, or high",
        });
      }
    }

    const diagnosisLog = await DiagnosisLogs.findByIdAndUpdate(
      diagnosisLogId,
      { symptoms, aiResponse, riskLevel },
      { new: true }
    ).populate("patientId", "name contact age");

    if (!diagnosisLog) {
      return res.status(404).json({ message: "Diagnosis log not found" });
    }

    return res.status(200).json({
      message: "Diagnosis log updated successfully",
      diagnosisLog,
    });
  } catch (error) {
    console.error("Update Diagnosis Log Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Delete Diagnosis Log
export const deleteDiagnosisLog = async (req, res) => {
  try {
    const { diagnosisLogId } = req.params;

    const diagnosisLog = await DiagnosisLogs.findByIdAndDelete(diagnosisLogId);

    if (!diagnosisLog) {
      return res.status(404).json({ message: "Diagnosis log not found" });
    }

    return res.status(200).json({
      message: "Diagnosis log deleted successfully",
    });
  } catch (error) {
    console.error("Delete Diagnosis Log Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get Diagnosis Logs by Risk Level
export const getDiagnosisLogsByRiskLevel = async (req, res) => {
  try {
    const { riskLevel } = req.params;

    const validRiskLevels = ["low", "medium", "high"];
    if (!validRiskLevels.includes(riskLevel)) {
      return res.status(400).json({
        message: "Risk level must be: low, medium, or high",
      });
    }

    const diagnosisLogs = await DiagnosisLogs.find({ riskLevel }).populate(
      "patientId",
      "name contact age"
    );

    return res.status(200).json({
      message: "Diagnosis logs retrieved by risk level successfully",
      diagnosisLogs,
    });
  } catch (error) {
    console.error("Get Diagnosis Logs by Risk Level Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
