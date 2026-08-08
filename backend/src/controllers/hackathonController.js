import Hackathon from "../models/Hackathon.js";
import Registration from "../models/Registration.js";
import Review from "../models/Review.js";
import Submission from "../models/Submission.js";
import Team from "../models/Team.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/appError.js";
import { ROLES } from "../utils/constants.js";

const buildStatus = (hackathon) => {
  const now = new Date();
  if (now < new Date(hackathon.startDate)) return "Upcoming";
  if (now > new Date(hackathon.endDate)) return "Completed";
  return "Ongoing";
};

export const listHackathons = asyncHandler(async (req, res) => {
  const { search, mode, theme, registration, status } = req.query;
  const query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { theme: { $regex: search, $options: "i" } },
    ];
  }

  if (mode) query.mode = mode;
  if (theme) query.theme = theme;
  if (registration === "open") query.registrationOpen = true;
  if (registration === "closed") query.registrationOpen = false;

  const hackathons = await Hackathon.find(query)
    .populate("organizer", "name email")
    .populate("judges", "name email")
    .sort({ startDate: 1 });

  const filtered = status
    ? hackathons.filter((hackathon) => buildStatus(hackathon) === status)
    : hackathons;

  res.json({
    hackathons: filtered.map((hackathon) => ({
      ...hackathon.toObject(),
      computedStatus: buildStatus(hackathon),
    })),
  });
});

export const getHackathonById = asyncHandler(async (req, res) => {
  const hackathon = await Hackathon.findById(req.params.id)
    .populate("organizer", "name email")
    .populate("judges", "name email role")
    .populate({
      path: "winners.team",
      select: "name",
    });

  if (!hackathon) {
    throw new AppError("Hackathon not found.", 404);
  }

  const registrations = await Registration.countDocuments({
    hackathon: hackathon._id,
  });
  const submissions = await Submission.countDocuments({
    hackathon: hackathon._id,
  });
  const teams = await Team.countDocuments({ hackathon: hackathon._id });

  res.json({
    hackathon: {
      ...hackathon.toObject(),
      computedStatus: buildStatus(hackathon),
      stats: { registrations, submissions, teams },
    },
  });
});

export const createHackathon = asyncHandler(async (req, res) => {
  const payload = {
    ...req.body,
    organizer: req.user._id,
    rules: Array.isArray(req.body.rules) ? req.body.rules : [],
    judgingCriteria: Array.isArray(req.body.judgingCriteria)
      ? req.body.judgingCriteria
      : [],
  };

  const hackathon = await Hackathon.create(payload);
  res.status(201).json({ hackathon });
});

export const updateHackathon = asyncHandler(async (req, res) => {
  const hackathon = await Hackathon.findById(req.params.id);
  if (!hackathon) {
    throw new AppError("Hackathon not found.", 404);
  }

  const isOwner = String(hackathon.organizer) === String(req.user._id);
  if (!isOwner && req.user.role !== ROLES.ADMIN) {
    throw new AppError("You can only edit your own hackathons.", 403);
  }

  Object.assign(hackathon, req.body);
  await hackathon.save();
  res.json({ hackathon });
});

export const deleteHackathon = asyncHandler(async (req, res) => {
  const hackathon = await Hackathon.findById(req.params.id);
  if (!hackathon) {
    throw new AppError("Hackathon not found.", 404);
  }

  const isOwner = String(hackathon.organizer) === String(req.user._id);
  if (!isOwner && req.user.role !== ROLES.ADMIN) {
    throw new AppError("You can only delete your own hackathons.", 403);
  }

  await hackathon.deleteOne();
  res.json({ message: "Hackathon deleted successfully." });
});

export const assignJudges = asyncHandler(async (req, res) => {
  const { judgeIds } = req.body;
  const hackathon = await Hackathon.findById(req.params.id);

  if (!hackathon) {
    throw new AppError("Hackathon not found.", 404);
  }

  const isOwner = String(hackathon.organizer) === String(req.user._id);
  if (!isOwner && req.user.role !== ROLES.ADMIN) {
    throw new AppError("Only the organizer or admin can assign judges.", 403);
  }

  const normalizedJudgeIds = Array.isArray(judgeIds)
    ? judgeIds
    : typeof judgeIds === "string"
      ? judgeIds
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];

  hackathon.judges = normalizedJudgeIds;
  await hackathon.save();

  const updatedHackathon = await Hackathon.findById(req.params.id).populate(
    "judges",
    "name email role",
  );

  res.json({ hackathon: updatedHackathon });
});

export const publishResults = asyncHandler(async (req, res) => {
  const hackathon = await Hackathon.findById(req.params.id);
  if (!hackathon) {
    throw new AppError("Hackathon not found.", 404);
  }

  const isOwner = String(hackathon.organizer) === String(req.user._id);
  if (!isOwner && req.user.role !== ROLES.ADMIN) {
    throw new AppError("Only the organizer or admin can publish results.", 403);
  }

  const reviews = await Review.find({ hackathon: hackathon._id }).populate({
    path: "submission",
    populate: { path: "team", select: "name" },
  });

  const aggregated = new Map();
  for (const review of reviews) {
    const submissionId = String(review.submission._id);
    const current = aggregated.get(submissionId) ?? {
      submission: review.submission._id,
      team: review.submission.team?._id,
      totalScore: 0,
      count: 0,
    };
    current.totalScore += review.totalScore;
    current.count += 1;
    aggregated.set(submissionId, current);
  }

  const winners = [...aggregated.values()]
    .map((item) => ({
      ...item,
      averageScore: Number((item.totalScore / item.count).toFixed(2)),
    }))
    .sort((a, b) => b.averageScore - a.averageScore)
    .slice(0, 3)
    .map((item, index) => ({
      position: index + 1,
      team: item.team,
      submission: item.submission,
    }));

  hackathon.winners = winners;
  await hackathon.save();

  res.json({ message: "Results published successfully.", winners });
});

export const getLeaderboard = asyncHandler(async (req, res) => {
  const hackathon = await Hackathon.findById(req.params.id);
  if (!hackathon) {
    throw new AppError("Hackathon not found.", 404);
  }

  const reviews = await Review.find({ hackathon: req.params.id }).populate({
    path: "submission",
    populate: { path: "team", select: "name" },
  });

  const scoreMap = new Map();
  for (const review of reviews) {
    const key = String(review.submission._id);
    const existing = scoreMap.get(key) ?? {
      teamName: review.submission.team?.name || "Unknown Team",
      projectName: review.submission.projectName,
      totalScore: 0,
      reviewCount: 0,
    };
    existing.totalScore += review.totalScore;
    existing.reviewCount += 1;
    scoreMap.set(key, existing);
  }

  const leaderboard = [...scoreMap.values()]
    .map((entry) => ({
      ...entry,
      averageScore: Number((entry.totalScore / entry.reviewCount).toFixed(2)),
    }))
    .sort((a, b) => b.averageScore - a.averageScore)
    .map((entry, index) => ({
      rank: index + 1,
      position: `${index + 1}${index === 0 ? "st" : index === 1 ? "nd" : index === 2 ? "rd" : "th"}`,
      teamName: entry.teamName,
      projectName: entry.projectName,
      totalScore: entry.averageScore,
    }));

  res.json({ leaderboard });
});
