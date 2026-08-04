import express from "express";
import User from "../models/User.js";
import CreativeProfile from "../models/CreativeProfile.js";
import ClientProfile from "../models/ClientProfile.js";
import Opportunity from "../models/Opportunity.js";
import Application from "../models/Application.js";
import { protect, requireRole } from "../middleware/auth.js";

const router = express.Router();
router.use(protect, requireRole("admin"));

// GET /api/admin/stats - dashboard overview
router.get("/stats", async (req, res) => {
  const [creatives, clients, opportunities, applications, hired] = await Promise.all([
    CreativeProfile.countDocuments(),
    ClientProfile.countDocuments(),
    Opportunity.countDocuments(),
    Application.countDocuments(),
    Application.countDocuments({ status: { $in: ["Hired", "Completed"] } }),
  ]);
  const commissionAgg = await Application.aggregate([
    { $match: { status: "Completed" } },
    { $group: { _id: null, total: { $sum: "$commission" } } },
  ]);
  res.json({
    creatives,
    clients,
    opportunities,
    applications,
    hired,
    totalCommissionEarned: commissionAgg[0]?.total || 0,
  });
});

// GET /api/admin/creatives - manage & verify
router.get("/creatives", async (req, res) => {
  const list = await CreativeProfile.find().populate("user", "fullName email phone isActive");
  res.json(list);
});

// PUT /api/admin/creatives/:id/verify - bump verification level
router.put("/creatives/:id/verify", async (req, res) => {
  const { level } = req.body; // Registered | Verified | Pro | Recommended
  const profile = await CreativeProfile.findByIdAndUpdate(
    req.params.id,
    { "verification.level": level, "verification.idSubmitted": true },
    { new: true }
  );
  res.json(profile);
});

// GET /api/admin/clients
router.get("/clients", async (req, res) => {
  const list = await ClientProfile.find().populate("user", "fullName email phone isActive");
  res.json(list);
});

// PUT /api/admin/users/:id/status - suspend or reactivate an account
router.put("/users/:id/status", async (req, res) => {
  const { isActive } = req.body; // true = reactivate, false = suspend
  const user = await User.findByIdAndUpdate(req.params.id, { isActive }, { new: true });
  res.json(user);
});

// DELETE /api/admin/users/:id - permanently remove an account and its profile
router.delete("/users/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (user.role === "creative") {
    await CreativeProfile.deleteOne({ user: user._id });
  } else if (user.role === "client") {
    await ClientProfile.deleteOne({ user: user._id });
  }
  await user.deleteOne();
  res.json({ message: "Account deleted" });
});

// PUT /api/admin/opportunities/:id/feature
router.put("/opportunities/:id/feature", async (req, res) => {
  const opp = await Opportunity.findByIdAndUpdate(
    req.params.id,
    { featured: req.body.featured },
    { new: true }
  );
  res.json(opp);
});

// GET /api/admin/applications - full contact details for manual connecting
router.get("/applications", async (req, res) => {
  const { status } = req.query;
  const filter = status ? { status } : {};
  const applications = await Application.find(filter)
    .populate({
      path: "creative",
      select: "professionalName category user",
      populate: { path: "user", select: "fullName email phone" },
    })
    .populate({
      path: "opportunity",
      select: "title budget deadline postedBy",
      populate: { path: "postedBy", select: "fullName email phone" },
    })
    .sort({ createdAt: -1 });
  res.json(applications);
});

// GET /api/admin/opportunities - every posted job, with client info and applicant counts
router.get("/opportunities", async (req, res) => {
  const opportunities = await Opportunity.find()
    .populate("postedBy", "fullName email phone")
    .sort({ createdAt: -1 });

  const withCounts = await Promise.all(
    opportunities.map(async (o) => {
      const applicantCount = await Application.countDocuments({ opportunity: o._id });
      return { ...o.toObject(), applicantCount };
    })
  );

  res.json(withCounts);
});

export default router;
