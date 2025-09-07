import express from "express";
import Doctor from "../models/Doctor.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const doctor = new Doctor(req.body);
  await doctor.save();
  res.json(doctor);
});

router.get("/", async (req, res) => {
  const doctors = await Doctor.find().populate("hospital");
  res.json(doctors);
});

export default router;
