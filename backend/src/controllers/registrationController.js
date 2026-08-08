import Hackathon from "../models/Hackathon.js";
import Registration from "../models/Registration.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/appError.js";
import { REGISTRATION_STATUS, ROLES } from "../utils/constants.js";

export const registerForHackathon = asyncHandler(async (req, res) => {
  const hackathon = await Hackathon.findById(req.params.hackathonId);
  if (!hackathon) {
    throw new AppError("Hackathon not found.", 404);
  }

  if (!hackathon.registrationOpen || new Date() > new Date(hackathon.registrationDeadline)) {
    throw new AppError("Registration is closed for this hackathon.", 400);
  }

  const registration = await Registration.findOneAndUpdate(
    { hackathon: req.params.hackathonId, user: req.user._id },
    { status: REGISTRATION_STATUS.PENDING },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  res.status(201).json({ registration });
});

export const cancelRegistration = asyncHandler(async (req, res) => {
  const registration = await Registration.findOne({
    hackathon: req.params.hackathonId,
    user: req.user._id
  });

  if (!registration) {
    throw new AppError("Registration not found.", 404);
  }

  registration.status = REGISTRATION_STATUS.CANCELLED;
  await registration.save();

  res.json({ registration });
});

export const listRegistrations = asyncHandler(async (req, res) => {
  const hackathon = await Hackathon.findById(req.params.hackathonId);
  if (!hackathon) {
    throw new AppError("Hackathon not found.", 404);
  }

  const isOwner = String(hackathon.organizer) === String(req.user._id);
  if (!isOwner && req.user.role !== ROLES.ADMIN) {
    throw new AppError("Only the organizer or admin can view registrations.", 403);
  }

  const registrations = await Registration.find({ hackathon: req.params.hackathonId })
    .populate("user", "name email college")
    .populate("team", "name");

  res.json({ registrations });
});

export const updateRegistrationStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const registration = await Registration.findById(req.params.registrationId).populate("hackathon");

  if (!registration) {
    throw new AppError("Registration not found.", 404);
  }

  const isOwner = String(registration.hackathon.organizer) === String(req.user._id);
  if (!isOwner && req.user.role !== ROLES.ADMIN) {
    throw new AppError("Only the organizer or admin can update registration status.", 403);
  }

  registration.status = status;
  await registration.save();

  res.json({ registration });
});
