import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: String,
  contact: String
});

export default mongoose.model("Hospital", hospitalSchema);
