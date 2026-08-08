import Hackathon from "../models/Hackathon.js";
import Submission from "../models/Submission.js";
import Team from "../models/Team.js";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/appError.js";
import { USER_STATUS } from "../utils/constants.js";

export const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json({ users });
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new AppError("User not found.", 404);
  }

  user.name = req.body.name ?? user.name;
  user.role = req.body.role ?? user.role;
  user.college = req.body.college ?? user.college;
  user.status = req.body.status ?? user.status;

  await user.save();
  res.json({ user });
});

export const toggleBlockUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new AppError("User not found.", 404);
  }

  user.status = user.status === USER_STATUS.ACTIVE ? USER_STATUS.BLOCKED : USER_STATUS.ACTIVE;
  await user.save();
  res.json({ user });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new AppError("User not found.", 404);
  }

  await user.deleteOne();
  res.json({ message: "User deleted successfully." });
});

export const getPlatformData = asyncHandler(async (req, res) => {
  const [hackathons, teams, submissions] = await Promise.all([
    Hackathon.find().populate("organizer", "name email"),
    Team.find().populate("leader", "name email"),
    Submission.find().populate("team", "name")
  ]);

  res.json({ hackathons, teams, submissions });
});
