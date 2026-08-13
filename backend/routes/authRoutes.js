import express from "express";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import CreativeProfile from "../models/CreativeProfile.js";
import ClientProfile from "../models/ClientProfile.js";
import { sendEmail } from "../config/sendEmail.js";

const router = express.Router();

const genToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });

const authPayload = (user) => ({
  _id: user._id,
  fullName: user.fullName,
  email: user.email,
  role: user.role,
  token: genToken(user._id),
});

const createProfileForRole = async (user, role, category) => {
  if (role === "creative") {
    await CreativeProfile.create({
      user: user._id,
      professionalName: user.fullName,
      category: category || "Other",
    });
  } else if (role === "client") {
    await ClientProfile.create({ user: user._id, companyName: user.fullName });
  }
};

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { fullName, email, password, role, phone, category } = req.body;

    if (!fullName || !email || !password || !role || !phone) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Email already registered" });

    const user = await User.create({ fullName, email, password, role, phone });
    await createProfileForRole(user, role, category);

    res.status(201).json(authPayload(user));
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
      return res
        .status(403)
        .json({
          message: "This account has been suspended. Contact TIVITI support.",
        });
    }
    res.json(authPayload(user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/google
// body: { credential }              -> login with an existing Google-linked account
// body: { credential, role, phone } -> sign up a new account via Google
const googleClient = process.env.GOOGLE_CLIENT_ID
  ? new OAuth2Client(process.env.GOOGLE_CLIENT_ID)
  : null;

router.post("/google", async (req, res) => {
  try {
    if (!googleClient) {
      return res
        .status(500)
        .json({
          message: "Google sign-in isn't configured on the server yet.",
        });
    }
    const { credential, role, phone, category } = req.body;
    if (!credential)
      return res.status(400).json({ message: "Missing Google credential" });

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const { email, name, sub: googleId } = payload;

    let user = await User.findOne({ email: email.toLowerCase() });

    if (user) {
      if (user.isActive === false) {
        return res
          .status(403)
          .json({
            message: "This account has been suspended. Contact TIVITI support.",
          });
      }
      if (!user.googleId) {
        user.googleId = googleId;
        user.authProvider = "google";
        await user.save();
      }
      return res.json(authPayload(user));
    }

    // No existing account — this is a sign-up. Needs role + phone to proceed.
    if (!role) {
      return res
        .status(404)
        .json({
          message:
            "No account found for this Google email. Please sign up first.",
        });
    }
    if (!phone) {
      return res
        .status(400)
        .json({ message: "Phone number is required to create an account." });
    }

    user = await User.create({
      fullName: name,
      email,
      role,
      phone,
      googleId,
      authProvider: "google",
    });
    await createProfileForRole(user, role, category);

    res.status(201).json(authPayload(user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/forgot-password
// Always responds with a generic success message, regardless of whether the
// email exists — avoids leaking which emails are registered.
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    const genericMessage = {
      message:
        "If an account exists for that email, a reset link has been sent.",
    };

    const user = await User.findOne({ email });
    if (!user || user.authProvider === "google") {
      return res.json(genericMessage);
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    user.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour
    await user.save();

    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${rawToken}`;
    await sendEmail({
      to: user.email,
      subject: "Reset your TIVITI password",
      html: `
        <p>Hi ${user.fullName},</p>
        <p>Someone requested a password reset for your TIVITI account. Click below to set a new password — this link expires in 1 hour.</p>
        <p><a href="${resetUrl}">${resetUrl}</a></p>
        <p>If you didn't request this, you can safely ignore this email.</p>
      `,
    });

    res.json(genericMessage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/reset-password/:token
router.post("/reset-password/:token", async (req, res) => {
  try {
    const { password } = req.body;
    if (!password || password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    const hashedToken = crypto
      .createHash("sha256")
      .update(req.params.token)
      .digest("hex");
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res
        .status(400)
        .json({ message: "This reset link is invalid or has expired." });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: "Password updated — you can now sign in." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
