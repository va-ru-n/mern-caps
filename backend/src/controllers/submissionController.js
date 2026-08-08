import Hackathon from "../models/Hackathon.js";
import Submission from "../models/Submission.js";
import Team from "../models/Team.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/appError.js";
import { ROLES, SUBMISSION_STATUS } from "../utils/constants.js";

const normalizeList = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

export const upsertSubmission = asyncHandler(async (req, res) => {
  const { teamId } = req.params;
  const team = await Team.findById(teamId).populate("hackathon");

  if (!team) {
    throw new AppError("Team not found.", 404);
  }

  const isMember = team.members.some(
    (member) => String(member.user) === String(req.user._id),
  );
  if (!isMember) {
    throw new AppError("Only team members can submit projects.", 403);
  }

  if (new Date() > new Date(team.hackathon.endDate)) {
    throw new AppError("Submission deadline has passed.", 400);
  }

  const payload = {
    ...req.body,
    hackathon: team.hackathon._id,
    team: team._id,
    submittedBy: req.user._id,
    techStack: normalizeList(req.body.techStack),
    screenshots: normalizeList(req.body.screenshots),
  };

  const submission = await Submission.findOneAndUpdate(
    { team: team._id },
    payload,
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
  );

  res.status(201).json({ submission });
});

export const getSubmissionByTeam = asyncHandler(async (req, res) => {
  const submission = await Submission.findOne({ team: req.params.teamId })
    .populate("team", "name")
    .populate("submittedBy", "name email");

  if (!submission) {
    throw new AppError("Submission not found.", 404);
  }

  res.json({ submission });
});

export const getSubmissionsForHackathon = asyncHandler(async (req, res) => {
  const hackathon = await Hackathon.findById(req.params.hackathonId);
  if (!hackathon) {
    throw new AppError("Hackathon not found.", 404);
  }

  const isOwner = String(hackathon.organizer) === String(req.user._id);
  const isJudge = hackathon.judges.some(
    (judgeId) => String(judgeId) === String(req.user._id),
  );

  if (!isOwner && !isJudge && req.user.role !== ROLES.ADMIN) {
    throw new AppError("You cannot view these submissions.", 403);
  }

  const submissions = await Submission.find({
    hackathon: req.params.hackathonId,
  })
    .populate("team", "name")
    .populate("submittedBy", "name email");

  res.json({ submissions });
});

export const updateSubmissionStatus = asyncHandler(async (req, res) => {
  const submission = await Submission.findById(
    req.params.submissionId,
  ).populate("hackathon");

  if (!submission) {
    throw new AppError("Submission not found.", 404);
  }

  const hackathon = submission.hackathon;
  if (!hackathon) {
    throw new AppError("Hackathon not found.", 404);
  }

  const isOwner = String(hackathon.organizer) === String(req.user._id);
  if (!isOwner && req.user.role !== ROLES.ADMIN) {
    throw new AppError("You cannot update this submission.", 403);
  }

  const { status } = req.body;
  if (!Object.values(SUBMISSION_STATUS).includes(status)) {
    throw new AppError("Invalid submission status.", 400);
  }

  submission.status = status;
  await submission.save();

  res.json({ submission });
});
