import express from "express";
import {
  cancelRegistration,
  listRegistrations,
  registerForHackathon,
  updateRegistrationStatus
} from "../controllers/registrationController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { ROLES } from "../utils/constants.js";

const router = express.Router();

router.post("/:hackathonId", protect, authorize(ROLES.PARTICIPANT), registerForHackathon);
router.put("/:hackathonId/cancel", protect, authorize(ROLES.PARTICIPANT), cancelRegistration);
router.get("/:hackathonId", protect, authorize(ROLES.ORGANIZER, ROLES.ADMIN), listRegistrations);
router.put("/status/:registrationId", protect, authorize(ROLES.ORGANIZER, ROLES.ADMIN), updateRegistrationStatus);

export default router;
