import mongoose from "mongoose";

const winnerSchema = new mongoose.Schema(
  {
    position: { type: Number, required: true },
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    submission: { type: mongoose.Schema.Types.ObjectId, ref: "Submission" }
  },
  { _id: false }
);

const hackathonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    theme: { type: String, required: true, trim: true },
    mode: { type: String, enum: ["Online", "Offline"], required: true },
    venue: { type: String, required: true, trim: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    registrationDeadline: { type: Date, required: true },
    bannerImage: { type: String, default: "" },
    prizePool: { type: String, required: true, trim: true },
    maxTeamSize: { type: Number, required: true, min: 1, max: 10 },
    rules: [{ type: String }],
    judgingCriteria: [{ type: String }],
    registrationOpen: { type: Boolean, default: true },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    judges: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    winners: [winnerSchema]
  },
  { timestamps: true }
);

export default mongoose.model("Hackathon", hackathonSchema);
