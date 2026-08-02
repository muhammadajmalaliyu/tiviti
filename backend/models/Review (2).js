import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    application: { type: mongoose.Schema.Types.ObjectId, ref: "Application", required: true },
    from: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    to: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    direction: { type: String, enum: ["clientToCreative", "creativeToClient"], required: true },
    ratings: {
      professionalism: { type: Number, min: 1, max: 5 },
      communication: { type: Number, min: 1, max: 5 },
      punctuality: { type: Number, min: 1, max: 5 },
      quality: { type: Number, min: 1, max: 5 },
      overall: { type: Number, min: 1, max: 5, required: true },
    },
    comment: { type: String, maxlength: 600 },
  },
  { timestamps: true }
);

export default mongoose.model("Review", reviewSchema);
