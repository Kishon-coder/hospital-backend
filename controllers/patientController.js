import Patient from "../models/Patient.js";
import Doctor from "../models/Doctor.js";
import Hospital from "../models/Hospital.js";

// ✅ Get all patients (with doctor + hospital)
export const getPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll({
      include: [
        { model: Doctor, attributes: ["id", "name", "specialization"] },
        { model: Hospital, attributes: ["id", "name"] },
      ],
    });
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Create patient
export const createPatient = async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    const fullPatient = await Patient.findByPk(patient.id, {
      include: [
        { model: Doctor, attributes: ["id", "name", "specialization"] },
        { model: Hospital, attributes: ["id", "name"] },
      ],
    });
    res.status(201).json(fullPatient);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ✅ Update patient
export const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ message: "Patient not found" });

    await patient.update(req.body);

    const updated = await Patient.findByPk(patient.id, {
      include: [
        { model: Doctor, attributes: ["id", "name", "specialization"] },
        { model: Hospital, attributes: ["id", "name"] },
      ],
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ✅ Delete patient
export const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ message: "Patient not found" });

    await patient.destroy();
    res.json({ message: "Patient deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
