import mongoose from "mongoose";
import { REGISTRATION_STATUS } from "../utils/constants.js";

const registrationSchema = new mongoose.Schema(
  {
    hackathon: { type: mongoose.Schema.Types.ObjectId, ref: "Hackathon", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Team", default: null },
    status: {
      type: String,
      enum: Object.values(REGISTRATION_STATUS),
      default: REGISTRATION_STATUS.PENDING
    }
  },
  { timestamps: true }
);

registrationSchema.index({ hackathon: 1, user: 1 }, { unique: true });

export default mongoose.model("Registration", registrationSchema);
