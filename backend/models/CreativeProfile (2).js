import mongoose from "mongoose";

const creativeProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    professionalName: { type: String, trim: true },
    category: {
      type: String,
      enum: [
        "Voice-over",
        "Modelling",
        "Acting",
        "Presenting",
        "Photography",
        "Videography",
        "Content Creation",
        "Other",
      ],
      required: true,
    },
    subCategories: [{ type: String }],
    bio: { type: String, maxlength: 800 },
    location: { type: String, trim: true },
    languages: [{ type: String }],
    skills: [{ type: String }],
    ageRange: { type: String },
    gender: { type: String },
    yearsExperience: { type: Number, default: 0 },
    availability: { type: Boolean, default: true },

    portfolio: {
      images: [{ url: String, caption: String }],
      videos: [{ url: String, caption: String }],
      voiceSamples: [{ url: String, caption: String }],
    },

    verification: {
      level: {
        type: String,
        enum: ["Registered", "Verified", "Pro", "Recommended"],
        default: "Registered",
      },
      idSubmitted: { type: Boolean, default: false },
    },

    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },

    wallet: {
      totalEarned: { type: Number, default: 0 },
      totalFees: { type: Number, default: 0 },
      pending: { type: Number, default: 0 },
    },

    opportunityPreferences: {
      categories: [{ type: String }],
      languages: [{ type: String }],
      locations: [{ type: String }],
      remote: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

creativeProfileSchema.index({ category: 1, location: 1, "verification.level": 1 });

export default mongoose.model("CreativeProfile", creativeProfileSchema);
