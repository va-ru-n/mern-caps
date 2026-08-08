import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    hackathon: { type: mongoose.Schema.Types.ObjectId, ref: "Hackathon", required: true },
    submission: { type: mongoose.Schema.Types.ObjectId, ref: "Submission", required: true },
    judge: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    scores: {
      innovation: { type: Number, min: 0, max: 10, required: true },
      technicalComplexity: { type: Number, min: 0, max: 10, required: true },
      userInterface: { type: Number, min: 0, max: 10, required: true },
      functionality: { type: Number, min: 0, max: 10, required: true },
      scalability: { type: Number, min: 0, max: 10, required: true },
      documentation: { type: Number, min: 0, max: 10, required: true },
      presentation: { type: Number, min: 0, max: 10, required: true }
    },
    comments: { type: String, trim: true, default: "" },
    totalScore: { type: Number, required: true }
  },
  { timestamps: true }
);

reviewSchema.index({ submission: 1, judge: 1 }, { unique: true });

export default mongoose.model("Review", reviewSchema);
