import express from "express";
import Hospital from "../models/Hospital.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const hospital = new Hospital(req.body);
  await hospital.save();
  res.json(hospital);
});

router.get("/", async (req, res) => {
  const hospitals = await Hospital.find();
  res.json(hospitals);
});

export default router;
