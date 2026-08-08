import mongoose from "mongoose";

const teamMemberSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    isLeader: { type: Boolean, default: false }
  },
  { _id: false }
);

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    hackathon: { type: mongoose.Schema.Types.ObjectId, ref: "Hackathon", required: true },
    leader: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    members: [teamMemberSchema],
    inviteCode: { type: String, required: true, unique: true }
  },
  { timestamps: true }
);

teamSchema.index({ hackathon: 1, name: 1 }, { unique: true });

export default mongoose.model("Team", teamSchema);
