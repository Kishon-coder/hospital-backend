import Hospital from "../models/Hospital.js";

// ✅ Get all hospitals
export const getHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.findAll();
    res.json(hospitals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Create new hospital
export const createHospital = async (req, res) => {
  try {
    const hospital = await Hospital.create(req.body);
    res.status(201).json(hospital);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
