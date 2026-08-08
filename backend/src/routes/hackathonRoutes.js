import express from "express";
import {
  assignJudges,
  createHackathon,
  deleteHackathon,
  getHackathonById,
  getLeaderboard,
  listHackathons,
  publishResults,
  updateHackathon
} from "../controllers/hackathonController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { ROLES } from "../utils/constants.js";

const router = express.Router();

router.get("/", listHackathons);
router.get("/:id", getHackathonById);
router.get("/:id/leaderboard", getLeaderboard);
router.post("/", protect, authorize(ROLES.ORGANIZER, ROLES.ADMIN), createHackathon);
router.put("/:id", protect, authorize(ROLES.ORGANIZER, ROLES.ADMIN), updateHackathon);
router.delete("/:id", protect, authorize(ROLES.ORGANIZER, ROLES.ADMIN), deleteHackathon);
router.put("/:id/judges", protect, authorize(ROLES.ORGANIZER, ROLES.ADMIN), assignJudges);
router.post("/:id/publish-results", protect, authorize(ROLES.ORGANIZER, ROLES.ADMIN), publishResults);

export default router;
