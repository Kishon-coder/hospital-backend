import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  disease: String,
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" }
});

export default mongoose.model("Patient", patientSchema);
