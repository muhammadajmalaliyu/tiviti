import express from "express";
import Application from "../models/Application.js";
import Opportunity from "../models/Opportunity.js";
import CreativeProfile from "../models/CreativeProfile.js";
import { protect, requireRole } from "../middleware/auth.js";

const router = express.Router();
const COMMISSION_RATE = 0.1; // TIVITI's 10% success-based commission

// POST /api/applications - creative applies to an opportunity
router.post("/", protect, requireRole("creative"), async (req, res) => {
  try {
    const { opportunityId, message } = req.body;
    const creativeProfile = await CreativeProfile.findOne({ user: req.user._id });
    if (!creativeProfile) return res.status(404).json({ message: "Creative profile not found" });

    const opportunity = await Opportunity.findById(opportunityId);
    if (!opportunity || opportunity.status !== "Open") {
      return res.status(400).json({ message: "This opportunity is not open for applications" });
    }
    if (new Date(opportunity.deadline) <= new Date()) {
      return res.status(400).json({ message: "This opportunity's deadline has passed" });
    }

    const application = await Application.create({
      opportunity: opportunityId,
      creative: creativeProfile._id,
      message,
    });
    res.status(201).json(application);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "You already applied to this opportunity" });
    }
    res.status(500).json({ message: err.message });
  }
});

// GET /api/applications/me - creative's own applications
router.get("/me", protect, requireRole("creative"), async (req, res) => {
  const creativeProfile = await CreativeProfile.findOne({ user: req.user._id });
  const apps = await Application.find({ creative: creativeProfile._id })
    .populate("opportunity")
    .sort({ createdAt: -1 });
  res.json(apps);
});

// GET /api/applications/opportunity/:opportunityId - client views applicants
router.get("/opportunity/:opportunityId", protect, requireRole("client", "admin"), async (req, res) => {
  const apps = await Application.find({ opportunity: req.params.opportunityId })
    .populate({ path: "creative", populate: { path: "user", select: "fullName email" } })
    .sort({ createdAt: -1 });
  res.json(apps);
});

// PUT /api/applications/:id/status - client shortlists / hires / rejects
router.put("/:id/status", protect, requireRole("client", "admin"), async (req, res) => {
  try {
    const { status, agreedAmount } = req.body; // Shortlisted | Hired | Rejected
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: "Application not found" });

    application.status = status;
    if (status === "Hired" && agreedAmount) {
      application.agreedAmount = agreedAmount;
      application.commission = Math.round(agreedAmount * COMMISSION_RATE);
      application.payout = agreedAmount - application.commission;
    }
    await application.save();
    res.json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/applications/:id/complete - mark job done, settle the creative's wallet
router.put("/:id/complete", protect, requireRole("client", "admin"), async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application || application.status !== "Hired") {
      return res.status(400).json({ message: "Application must be Hired before completing" });
    }
    application.status = "Completed";
    await application.save();

    const creative = await CreativeProfile.findById(application.creative);
    creative.wallet.totalEarned += application.payout || 0;
    creative.wallet.totalFees += application.commission || 0;
    await creative.save();

    res.json({ message: "Job marked complete, wallet updated", application });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
