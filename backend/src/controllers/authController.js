import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/appError.js";
import { signToken } from "../utils/jwt.js";
import { ROLES } from "../utils/constants.js";

const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  college: user.college,
  bio: user.bio,
  avatar: user.avatar,
  skills: user.skills,
  status: user.status,
  createdAt: user.createdAt
});

export const signup = asyncHandler(async (req, res) => {
  const { name, email, password, role, college } = req.body;

  if (!name || !email || !password) {
    throw new AppError("Name, email, and password are required.", 400);
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new AppError("Email already exists.", 409);
  }

  const user = await User.create({
    name,
    email,
    password,
    role: role === ROLES.ADMIN ? ROLES.PARTICIPANT : role,
    college
  });

  const token = signToken({ id: user._id, role: user.role });
  res.status(201).json({ token, user: sanitizeUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await user.comparePassword(password))) {
    throw new AppError("Invalid email or password.", 401);
  }

  const token = signToken({ id: user._id, role: user.role });
  res.json({ token, user: sanitizeUser(user) });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: req.user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, college, bio, avatar, skills } = req.body;
  const user = await User.findById(req.user._id);

  user.name = name ?? user.name;
  user.college = college ?? user.college;
  user.bio = bio ?? user.bio;
  user.avatar = avatar ?? user.avatar;
  user.skills = Array.isArray(skills) ? skills : user.skills;

  await user.save();
  res.json({ user: sanitizeUser(user) });
});

export const listJudges = asyncHandler(async (req, res) => {
  const judges = await User.find({ role: "judge" }).select("name email role status");
  res.json({ judges });
});
