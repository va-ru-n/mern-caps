import Hackathon from "../models/Hackathon.js";
import Registration from "../models/Registration.js";
import Review from "../models/Review.js";
import Submission from "../models/Submission.js";
import Team from "../models/Team.js";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ROLES } from "../utils/constants.js";

export const getDashboard = asyncHandler(async (req, res) => {
  if (req.user.role === ROLES.ADMIN) {
    const [users, hackathons, teams, submissions, reviews] = await Promise.all([
      User.countDocuments(),
      Hackathon.countDocuments(),
      Team.countDocuments(),
      Submission.countDocuments(),
      Review.countDocuments(),
    ]);

    res.json({
      role: ROLES.ADMIN,
      stats: { users, hackathons, teams, submissions, reviews },
    });
    return;
  }

  if (req.user.role === ROLES.ORGANIZER) {
    const myHackathons = await Hackathon.find({ organizer: req.user._id });
    const hackathonIds = myHackathons.map((hackathon) => hackathon._id);
    const [registrations, submissions] = await Promise.all([
      Registration.countDocuments({ hackathon: { $in: hackathonIds } }),
      Submission.countDocuments({ hackathon: { $in: hackathonIds } }),
    ]);

    res.json({
      role: ROLES.ORGANIZER,
      stats: {
        myHackathons: myHackathons.length,
        registrations,
        submissions,
        winnersPublished: myHackathons.filter(
          (hackathon) => hackathon.winners.length > 0,
        ).length,
      },
    });
    return;
  }

  if (req.user.role === ROLES.JUDGE) {
    const userId = String(req.user._id);
    const assignedHackathons = await Hackathon.find().select("_id judges");
    const hackathonIds = assignedHackathons
      .filter((hackathon) =>
        (hackathon.judges || []).some((judgeId) => String(judgeId) === userId),
      )
      .map((hackathon) => hackathon._id);
    const assignedProjects = await Submission.countDocuments({
      hackathon: { $in: hackathonIds },
    });
    const completedReviews = await Review.countDocuments({
      judge: req.user._id,
    });

    res.json({
      role: ROLES.JUDGE,
      stats: {
        assignedProjects,
        pendingReviews: Math.max(assignedProjects - completedReviews, 0),
        completedReviews,
      },
    });
    return;
  }

  const registrations = await Registration.find({
    user: req.user._id,
  }).populate("hackathon", "title");
  const teamCount = await Team.countDocuments({ "members.user": req.user._id });
  const submissionCount = await Submission.countDocuments({
    submittedBy: req.user._id,
  });

  res.json({
    role: ROLES.PARTICIPANT,
    stats: {
      registeredHackathons: registrations.length,
      teams: teamCount,
      submissions: submissionCount,
      resultsAvailable: registrations.filter((item) => item.hackathon).length,
    },
  });
});
