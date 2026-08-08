import express from "express";
import { getAssignedProjects, upsertReview } from "../controllers/reviewController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { ROLES } from "../utils/constants.js";

const router = express.Router();

router.get("/assigned", protect, authorize(ROLES.JUDGE), getAssignedProjects);
router.post("/:submissionId", protect, authorize(ROLES.JUDGE), upsertReview);
router.put("/:submissionId", protect, authorize(ROLES.JUDGE), upsertReview);

export default router;
