import express from "express";
import {
  createTeam,
  deleteTeam,
  getTeamsByHackathon,
  joinTeam,
  leaveTeam,
  removeMember,
  transferLeadership,
  updateTeam
} from "../controllers/teamController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { ROLES } from "../utils/constants.js";

const router = express.Router();

router.get("/hackathon/:hackathonId", protect, getTeamsByHackathon);
router.post("/", protect, authorize(ROLES.PARTICIPANT), createTeam);
router.put("/:id", protect, authorize(ROLES.PARTICIPANT), updateTeam);
router.post("/join", protect, authorize(ROLES.PARTICIPANT), joinTeam);
router.put("/:id/leave", protect, authorize(ROLES.PARTICIPANT), leaveTeam);
router.put("/:id/remove/:memberId", protect, authorize(ROLES.PARTICIPANT), removeMember);
router.put("/:id/transfer", protect, authorize(ROLES.PARTICIPANT), transferLeadership);
router.delete("/:id", protect, authorize(ROLES.PARTICIPANT, ROLES.ADMIN), deleteTeam);

export default router;
