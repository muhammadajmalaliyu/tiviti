import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import CreativeProfile from "../models/CreativeProfile.js";
import ClientProfile from "../models/ClientProfile.js";

const router = express.Router();

const genToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { fullName, email, password, role, phone, category } = req.body;

    if (!fullName || !email || !password || !role || !phone) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already registered" });

    const user = await User.create({ fullName, email, password, role, phone });

    if (role === "creative") {
      await CreativeProfile.create({
        user: user._id,
        professionalName: fullName,
        category: category || "Other",
      });
    } else if (role === "client") {
      await ClientProfile.create({ user: user._id, companyName: fullName });
    }

    res.status(201).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      token: genToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    if (user.isActive === false) {
      return res.status(403).json({ message: "This account has been suspended. Contact TIVITI support." });
    }
    res.json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      token: genToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
