import mongoose from "mongoose";

const opportunitySchema = new mongoose.Schema(
  {
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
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
    description: { type: String, required: true },
    location: { type: String, default: "Remote" },
    remote: { type: Boolean, default: false },

    requirements: {
      gender: { type: String, default: "Any" },
      ageRange: { type: String },
      languages: [{ type: String }],
      skills: [{ type: String }],
      numberNeeded: { type: Number, default: 1 },
    },

    budget: { type: Number, required: true },
    deadline: { type: Date, required: true },
    duration: { type: String },

    status: {
      type: String,
      enum: ["Open", "In Review", "Filled", "Closed"],
      default: "Open",
    },

    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

opportunitySchema.index({ category: 1, status: 1, location: 1 });

export default mongoose.model("Opportunity", opportunitySchema);
