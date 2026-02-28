const { Appointment } = require("../models/appointmentsm.model");


const appointmentController = {
  createAppointment: async (req, res) => {
    try {
      const appointment = await Appointment.create(req.body);
      res.status(201).json(appointment);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
  getAllAppointments: async (req, res) => {
    try {
      const appointments = await Appointment.findAll();
      res.json(appointments);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getAppointmentsByDoctor: async (req, res) => {
    try {
      const appointments = await Appointment.findAll({
        where: { doctorId: req.params.doctorId },
      });
      res.json(appointments);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getAppointmentsByPatient: async (req, res) => {
    try {
      const appointments = await Appointment.findAll({
        where: { patientId: req.params.patientId },
      });
      res.json(appointments);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getAppointmentById: async (req, res) => {
    try {
      const appointment = await Appointment.findByPk(req.params.appointmentId);
      if (!appointment) return res.status(404).json({ message: "Appointment not found" });
      res.json(appointment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  updateAppointment: async (req, res) => {
    try {
      const [updatedRows] = await Appointment.update(req.body, { where: { id: req.params.appointmentId } });
      if (!updatedRows) return res.status(404).json({ message: "Appointment not found" });
      const updatedAppointment = await Appointment.findByPk(req.params.appointmentId);
      res.json(updatedAppointment);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
  deleteAppointment: async (req, res) => {
    try {
      const deletedRows = await Appointment.destroy({ where: { id: req.params.appointmentId } });
      if (!deletedRows) return res.status(404).json({ message: "Appointment not found" });
      res.json({ message: "Appointment deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};

module.exports = appointmentController;