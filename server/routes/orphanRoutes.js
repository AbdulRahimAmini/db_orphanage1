
import express from "express";
import Orphan from "../models/Orphan.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const data = await Orphan.find();
  res.json(data);
});

router.post("/", async (req, res) => {
  const newItem = new Orphan(req.body);
  await newItem.save();
  res.json(newItem);
});

router.delete("/:id", async (req, res) => {
  await Orphan.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
