import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: String,
  hospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital" }
});

export default mongoose.model("Doctor", doctorSchema);
