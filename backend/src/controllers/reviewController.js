import Hackathon from "../models/Hackathon.js";
import Review from "../models/Review.js";
import Submission from "../models/Submission.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/appError.js";
import { SCORE_FIELDS } from "../utils/constants.js";

const calculateTotalScore = (scores) =>
  SCORE_FIELDS.reduce((sum, field) => sum + Number(scores[field] || 0), 0);

export const getAssignedProjects = asyncHandler(async (req, res) => {
  const userId = String(req.user._id);
  const hackathons = await Hackathon.find().select("_id title judges");
  const assignedHackathonIds = hackathons
    .filter((hackathon) =>
      (hackathon.judges || []).some((judgeId) => String(judgeId) === userId),
    )
    .map((hackathon) => hackathon._id);

  const submissions = await Submission.find({
    hackathon: { $in: assignedHackathonIds },
  })
    .populate("team", "name")
    .populate("hackathon", "title");

  const reviews = await Review.find({ judge: req.user._id }).select(
    "submission",
  );
  const reviewedIds = new Set(
    reviews.map((review) => String(review.submission)),
  );

  res.json({
    submissions: submissions.map((submission) => ({
      ...submission.toObject(),
      reviewStatus: reviewedIds.has(String(submission._id))
        ? "completed"
        : "pending",
    })),
  });
});

export const upsertReview = asyncHandler(async (req, res) => {
  const submission = await Submission.findById(
    req.params.submissionId,
  ).populate("hackathon");

  if (!submission) {
    throw new AppError("Submission not found.", 404);
  }

  const isAssignedJudge = submission.hackathon.judges.some(
    (judgeId) => String(judgeId) === String(req.user._id),
  );

  if (!isAssignedJudge) {
    throw new AppError("You are not assigned to review this submission.", 403);
  }

  const totalScore = calculateTotalScore(req.body.scores || {});

  const review = await Review.findOneAndUpdate(
    { submission: submission._id, judge: req.user._id },
    {
      hackathon: submission.hackathon._id,
      submission: submission._id,
      judge: req.user._id,
      scores: req.body.scores,
      comments: req.body.comments,
      totalScore,
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
  );

  res.status(201).json({ review });
});
