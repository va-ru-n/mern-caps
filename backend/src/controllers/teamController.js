import Hackathon from "../models/Hackathon.js";
import Registration from "../models/Registration.js";
import Team from "../models/Team.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/appError.js";
import { REGISTRATION_STATUS, ROLES } from "../utils/constants.js";

const ensureMembership = (team, userId) =>
  team.members.some((member) => String(member.user) === String(userId));

export const createTeam = asyncHandler(async (req, res) => {
  const { name, hackathonId } = req.body;
  const hackathon = await Hackathon.findById(hackathonId);

  if (!hackathon) {
    throw new AppError("Hackathon not found.", 404);
  }

  const registration = await Registration.findOne({
    hackathon: hackathonId,
    user: req.user._id,
    status: REGISTRATION_STATUS.APPROVED
  });

  if (!registration) {
    throw new AppError("Only approved participants can create teams.", 400);
  }

  const team = await Team.create({
    name,
    hackathon: hackathonId,
    leader: req.user._id,
    members: [{ user: req.user._id, isLeader: true }],
    inviteCode: `${name.slice(0, 4).toUpperCase()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
  });

  registration.team = team._id;
  await registration.save();

  res.status(201).json({ team });
});

export const getTeamsByHackathon = asyncHandler(async (req, res) => {
  const teams = await Team.find({ hackathon: req.params.hackathonId })
    .populate("leader", "name email")
    .populate("members.user", "name email college");

  res.json({ teams });
});

export const updateTeam = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) {
    throw new AppError("Team not found.", 404);
  }

  if (String(team.leader) !== String(req.user._id)) {
    throw new AppError("Only the team leader can edit the team.", 403);
  }

  team.name = req.body.name ?? team.name;
  await team.save();
  res.json({ team });
});

export const joinTeam = asyncHandler(async (req, res) => {
  const { inviteCode } = req.body;
  const team = await Team.findOne({ inviteCode }).populate("hackathon");

  if (!team) {
    throw new AppError("Invalid invite code.", 404);
  }

  if (ensureMembership(team, req.user._id)) {
    throw new AppError("You are already in this team.", 400);
  }

  if (team.members.length >= team.hackathon.maxTeamSize) {
    throw new AppError("Team is already full.", 400);
  }

  const registration = await Registration.findOne({
    hackathon: team.hackathon._id,
    user: req.user._id,
    status: REGISTRATION_STATUS.APPROVED
  });

  if (!registration) {
    throw new AppError("You must be approved for this hackathon first.", 400);
  }

  team.members.push({ user: req.user._id, isLeader: false });
  await team.save();

  registration.team = team._id;
  await registration.save();

  res.json({ team });
});

export const leaveTeam = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) {
    throw new AppError("Team not found.", 404);
  }

  if (String(team.leader) === String(req.user._id)) {
    throw new AppError("Team leader cannot leave without transferring leadership.", 400);
  }

  team.members = team.members.filter((member) => String(member.user) !== String(req.user._id));
  await team.save();

  await Registration.findOneAndUpdate(
    { hackathon: team.hackathon, user: req.user._id },
    { team: null }
  );

  res.json({ team });
});

export const removeMember = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) {
    throw new AppError("Team not found.", 404);
  }

  if (String(team.leader) !== String(req.user._id)) {
    throw new AppError("Only the leader can remove members.", 403);
  }

  team.members = team.members.filter((member) => String(member.user) !== req.params.memberId);
  await team.save();

  await Registration.findOneAndUpdate(
    { hackathon: team.hackathon, user: req.params.memberId },
    { team: null }
  );

  res.json({ team });
});

export const transferLeadership = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) {
    throw new AppError("Team not found.", 404);
  }

  if (String(team.leader) !== String(req.user._id)) {
    throw new AppError("Only the leader can transfer leadership.", 403);
  }

  if (!ensureMembership(team, req.body.newLeaderId)) {
    throw new AppError("New leader must be part of the team.", 400);
  }

  team.leader = req.body.newLeaderId;
  team.members = team.members.map((member) => ({
    user: member.user,
    isLeader: String(member.user) === String(req.body.newLeaderId)
  }));

  await team.save();
  res.json({ team });
});

export const deleteTeam = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) {
    throw new AppError("Team not found.", 404);
  }

  if (String(team.leader) !== String(req.user._id) && req.user.role !== ROLES.ADMIN) {
    throw new AppError("Only the leader or admin can delete the team.", 403);
  }

  await Registration.updateMany({ team: team._id }, { team: null });
  await team.deleteOne();
  res.json({ message: "Team deleted successfully." });
});
