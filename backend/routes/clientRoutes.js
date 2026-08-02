import express from "express";
import ClientProfile from "../models/ClientProfile.js";
import { protect, requireRole } from "../middleware/auth.js";

const router = express.Router();

router.get("/me", protect, requireRole("client"), async (req, res) => {
  const profile = await ClientProfile.findOne({ user: req.user._id });
  if (!profile) return res.status(404).json({ message: "Profile not found" });
  res.json(profile);
});

router.put("/me", protect, requireRole("client"), async (req, res) => {
  try {
    const allowedFields = ["companyName", "industry", "location", "website"];
    const updates = {};
    allowedFields.forEach((f) => {
      if (req.body[f] !== undefined) updates[f] = req.body[f];
    });
    const profile = await ClientProfile.findOneAndUpdate(
      { user: req.user._id },
      { $set: updates },
      { new: true, runValidators: true }
    );
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
