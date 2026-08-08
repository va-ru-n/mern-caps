import express from "express";
import {
  getSubmissionByTeam,
  getSubmissionsForHackathon,
  updateSubmissionStatus,
  upsertSubmission,
} from "../controllers/submissionController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { ROLES } from "../utils/constants.js";

const router = express.Router();

router.get("/team/:teamId", protect, getSubmissionByTeam);
router.get("/hackathon/:hackathonId", protect, getSubmissionsForHackathon);
router.patch(
  "/:submissionId/status",
  protect,
  authorize(ROLES.ORGANIZER, ROLES.ADMIN),
  updateSubmissionStatus,
);
router.post(
  "/team/:teamId",
  protect,
  authorize(ROLES.PARTICIPANT),
  upsertSubmission,
);
router.put(
  "/team/:teamId",
  protect,
  authorize(ROLES.PARTICIPANT),
  upsertSubmission,
);

export default router;
