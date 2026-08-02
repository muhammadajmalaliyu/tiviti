import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    opportunity: { type: mongoose.Schema.Types.ObjectId, ref: "Opportunity", required: true },
    creative: { type: mongoose.Schema.Types.ObjectId, ref: "CreativeProfile", required: true },
    message: { type: String, maxlength: 1000 },
    status: {
      type: String,
      enum: ["Pending", "Shortlisted", "Hired", "Rejected", "Completed"],
      default: "Pending",
    },
    agreedAmount: { type: Number },
    commission: { type: Number },
    payout: { type: Number },
  },
  { timestamps: true }
);

applicationSchema.index({ opportunity: 1, creative: 1 }, { unique: true });

export default mongoose.model("Application", applicationSchema);
