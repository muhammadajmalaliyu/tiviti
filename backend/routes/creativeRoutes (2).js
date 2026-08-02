import express from "express";
import CreativeProfile from "../models/CreativeProfile.js";
import { protect, requireRole } from "../middleware/auth.js";

const router = express.Router();

// GET /api/creatives  - search/list (public)
// query params: category, location, language, gender, verified, q
router.get("/", async (req, res) => {
  try {
    const { category, location, language, gender, verifiedOnly, q } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (location) filter.location = new RegExp(location, "i");
    if (language) filter.languages = new RegExp(language, "i");
    if (gender) filter.gender = gender;
    if (verifiedOnly === "true") filter["verification.level"] = { $ne: "Registered" };
    if (q) {
      filter.$or = [
        { professionalName: new RegExp(q, "i") },
        { skills: new RegExp(q, "i") },
        { bio: new RegExp(q, "i") },
      ];
    }
    const creatives = await CreativeProfile.find(filter)
      .populate("user", "fullName email")
      .sort({ "verification.level": -1, ratingAvg: -1 });
    res.json(creatives);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/creatives/me - the logged-in creative's own profile
router.get("/me", protect, requireRole("creative"), async (req, res) => {
  const profile = await CreativeProfile.findOne({ user: req.user._id });
  if (!profile) return res.status(404).json({ message: "Profile not found" });
  res.json(profile);
});

// GET /api/creatives/:id - single profile (public - the Creative Card)
router.get("/:id", async (req, res) => {
  const profile = await CreativeProfile.findById(req.params.id).populate(
    "user",
    "fullName email phone"
  );
  if (!profile) return res.status(404).json({ message: "Profile not found" });
  res.json(profile);
});

// PUT /api/creatives/me - update own profile
router.put("/me", protect, requireRole("creative"), async (req, res) => {
  try {
    const allowedFields = [
      "professionalName",
      "category",
      "subCategories",
      "bio",
      "location",
      "languages",
      "skills",
      "ageRange",
      "gender",
      "yearsExperience",
      "availability",
      "opportunityPreferences",
    ];
    const updates = {};
    allowedFields.forEach((f) => {
      if (req.body[f] !== undefined) updates[f] = req.body[f];
    });

    const profile = await CreativeProfile.findOneAndUpdate(
      { user: req.user._id },
      { $set: updates },
      { new: true, runValidators: true }
    );
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/creatives/me/portfolio - add a portfolio item (image/video/voice sample URL)
router.post("/me/portfolio", protect, requireRole("creative"), async (req, res) => {
  try {
    const { type, url, caption } = req.body; // type: images | videos | voiceSamples
    if (!["images", "videos", "voiceSamples"].includes(type)) {
      return res.status(400).json({ message: "Invalid portfolio type" });
    }
    const profile = await CreativeProfile.findOne({ user: req.user._id });
    profile.portfolio[type].push({ url, caption });
    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
