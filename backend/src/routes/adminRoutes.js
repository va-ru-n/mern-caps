import express from "express";
import {
  deleteUser,
  getPlatformData,
  getUsers,
  toggleBlockUser,
  updateUser
} from "../controllers/adminController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { ROLES } from "../utils/constants.js";

const router = express.Router();

router.use(protect, authorize(ROLES.ADMIN));
router.get("/users", getUsers);
router.put("/users/:id", updateUser);
router.put("/users/:id/toggle-block", toggleBlockUser);
router.delete("/users/:id", deleteUser);
router.get("/platform", getPlatformData);

export default router;
