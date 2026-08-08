import mongoose from "mongoose";
import { SUBMISSION_STATUS } from "../utils/constants.js";

const submissionSchema = new mongoose.Schema(
  {
    hackathon: { type: mongoose.Schema.Types.ObjectId, ref: "Hackathon", required: true },
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true, unique: true },
    submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    projectName: { type: String, required: true, trim: true },
    problemStatement: { type: String, required: true, trim: true },
    solution: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    githubUrl: { type: String, required: true, trim: true },
    liveDemoUrl: { type: String, default: "", trim: true },
    techStack: [{ type: String }],
    screenshots: [{ type: String }],
    presentationUrl: { type: String, default: "", trim: true },
    demoVideoUrl: { type: String, default: "", trim: true },
    status: {
      type: String,
      enum: Object.values(SUBMISSION_STATUS),
      default: SUBMISSION_STATUS.PENDING
    }
  },
  { timestamps: true }
);

export default mongoose.model("Submission", submissionSchema);
