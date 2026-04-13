
import mongoose from "mongoose";

const orphanSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  guardian: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Orphan", orphanSchema);
