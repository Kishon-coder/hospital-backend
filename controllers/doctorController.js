import Doctor from "../models/Doctor.js";
import Hospital from "../models/Hospital.js";

// ✅ Get all doctors with hospital
export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.findAll({ include: Hospital });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get doctor by id (with hospital)
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id, {
      include: Hospital,
    });
    if (!doctor) return res.status(404).json({ error: "Doctor not found" });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Create doctor (with hospital check + return joined data)
export const createDoctor = async (req, res) => {
  try {
    const { name, specialization, hospitalId } = req.body;

    if (!name || !hospitalId) {
      return res.status(400).json({ error: "Name and hospitalId are required" });
    }

    const hospital = await Hospital.findByPk(hospitalId);
    if (!hospital) {
      return res.status(404).json({ error: "Hospital not found" });
    }

    const doctor = await Doctor.create({ name, specialization, hospitalId });
    const fullDoctor = await Doctor.findByPk(doctor.id, { include: Hospital });

    res.status(201).json(fullDoctor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
