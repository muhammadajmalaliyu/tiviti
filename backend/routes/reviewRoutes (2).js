import express from "express";
import Review from "../models/Review.js";
import Application from "../models/Application.js";
import CreativeProfile from "../models/CreativeProfile.js";
import ClientProfile from "../models/ClientProfile.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// POST /api/reviews - leave a review after a Completed application
router.post("/", protect, async (req, res) => {
  try {
    const { applicationId, direction, ratings, comment, toUserId } = req.body;
    const application = await Application.findById(applicationId);
    if (!application || application.status !== "Completed") {
      return res.status(400).json({ message: "Can only review completed jobs" });
    }

    const review = await Review.create({
      application: applicationId,
      from: req.user._id,
      to: toUserId,
      direction,
      ratings,
      comment,
    });

    // Roll up the average rating
    if (direction === "clientToCreative") {
      const creative = await CreativeProfile.findOne({ user: toUserId });
      const total = creative.ratingAvg * creative.ratingCount + ratings.overall;
      creative.ratingCount += 1;
      creative.ratingAvg = total / creative.ratingCount;
      await creative.save();
    } else {
      const client = await ClientProfile.findOne({ user: toUserId });
      const total = client.ratingAvg * client.ratingCount + ratings.overall;
      client.ratingCount += 1;
      client.ratingAvg = total / client.ratingCount;
      await client.save();
    }

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/reviews/user/:userId
router.get("/user/:userId", async (req, res) => {
  const reviews = await Review.find({ to: req.params.userId }).sort({ createdAt: -1 });
  res.json(reviews);
});

export default router;
