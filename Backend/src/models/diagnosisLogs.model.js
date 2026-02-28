import mongoose from "mongoose";

const diagnosisLogsSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },
    symptoms: {
      type: String,
      required: true,
    },
    aiResponse: {
      type: String,
      required: true,
    },
    riskLevel: {
      type: String,
      enum: ["low", "medium", "high"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const DiagnosisLogs = mongoose.model("DiagnosisLogs", diagnosisLogsSchema);
