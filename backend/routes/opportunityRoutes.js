import express from "express";
import Opportunity from "../models/Opportunity.js";
import { protect, requireRole } from "../middleware/auth.js";

const router = express.Router();

// GET /api/opportunities - public board, filterable
router.get("/", async (req, res) => {
  try {
    const { category, location, remote, status } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (location) filter.location = new RegExp(location, "i");
    if (remote === "true") filter.remote = true;
    filter.status = status || "Open";

    const opportunities = await Opportunity.find(filter)
      .populate("postedBy", "fullName")
      .sort({ featured: -1, createdAt: -1 });
    res.json(opportunities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/opportunities/mine - client's own postings
router.get("/mine", protect, requireRole("client"), async (req, res) => {
  const list = await Opportunity.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
  res.json(list);
});

// GET /api/opportunities/:id
router.get("/:id", async (req, res) => {
  const opp = await Opportunity.findById(req.params.id).populate("postedBy", "fullName");
  if (!opp) return res.status(404).json({ message: "Opportunity not found" });
  res.json(opp);
});

// POST /api/opportunities - client or admin posts a job
router.post("/", protect, requireRole("client", "admin"), async (req, res) => {
  try {
    const opp = await Opportunity.create({ ...req.body, postedBy: req.user._id });
    res.status(201).json(opp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/opportunities/:id - update (owner only)
router.put("/:id", protect, requireRole("client", "admin"), async (req, res) => {
  const opp = await Opportunity.findById(req.params.id);
  if (!opp) return res.status(404).json({ message: "Opportunity not found" });
  if (req.user.role !== "admin" && String(opp.postedBy) !== String(req.user._id)) {
    return res.status(403).json({ message: "Not your opportunity" });
  }
  Object.assign(opp, req.body);
  await opp.save();
  res.json(opp);
});

// DELETE /api/opportunities/:id
router.delete("/:id", protect, requireRole("client", "admin"), async (req, res) => {
  const opp = await Opportunity.findById(req.params.id);
  if (!opp) return res.status(404).json({ message: "Opportunity not found" });
  if (req.user.role !== "admin" && String(opp.postedBy) !== String(req.user._id)) {
    return res.status(403).json({ message: "Not your opportunity" });
  }
  await opp.deleteOne();
  res.json({ message: "Opportunity removed" });
});

export default router;
