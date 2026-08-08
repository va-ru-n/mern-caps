import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDb } from "../config/db.js";
import Hackathon from "../models/Hackathon.js";
import Registration from "../models/Registration.js";
import Review from "../models/Review.js";
import Submission from "../models/Submission.js";
import Team from "../models/Team.js";
import User from "../models/User.js";
import { REGISTRATION_STATUS, ROLES } from "../utils/constants.js";

dotenv.config();

const run = async () => {
  await connectDb();

  await Promise.all([
    Review.deleteMany({}),
    Submission.deleteMany({}),
    Registration.deleteMany({}),
    Team.deleteMany({}),
    Hackathon.deleteMany({}),
    User.deleteMany({})
  ]);

  const [admin, organizer, judge, participantA, participantB] = await User.create([
    {
      name: "Admin One",
      email: "admin@hackhub.com",
      password: "Password123",
      role: ROLES.ADMIN
    },
    {
      name: "Olivia Organizer",
      email: "organizer@hackhub.com",
      password: "Password123",
      role: ROLES.ORGANIZER,
      college: "Tech Valley Institute"
    },
    {
      name: "Jay Judge",
      email: "judge@hackhub.com",
      password: "Password123",
      role: ROLES.JUDGE
    },
    {
      name: "Priya Participant",
      email: "participant1@hackhub.com",
      password: "Password123",
      role: ROLES.PARTICIPANT
    },
    {
      name: "Rohan Participant",
      email: "participant2@hackhub.com",
      password: "Password123",
      role: ROLES.PARTICIPANT
    }
  ]);

  const hackathon = await Hackathon.create({
    title: "HackHub FutureBuild 2026",
    description: "A campus hackathon focused on smart education, sustainability, and digital inclusion.",
    theme: "Smart Campus",
    mode: "Online",
    venue: "Virtual + Innovation Lab",
    startDate: new Date("2026-09-20"),
    endDate: new Date("2026-09-22"),
    registrationDeadline: new Date("2026-09-10"),
    prizePool: "INR 1,00,000",
    maxTeamSize: 4,
    rules: ["No plagiarism", "Team size up to 4", "Submit before deadline"],
    judgingCriteria: [
      "Innovation",
      "Technical Complexity",
      "User Interface",
      "Functionality",
      "Scalability",
      "Documentation",
      "Presentation"
    ],
    organizer: organizer._id,
    judges: [judge._id]
  });

  const registrations = await Registration.create([
    {
      hackathon: hackathon._id,
      user: participantA._id,
      status: REGISTRATION_STATUS.APPROVED
    },
    {
      hackathon: hackathon._id,
      user: participantB._id,
      status: REGISTRATION_STATUS.APPROVED
    }
  ]);

  const team = await Team.create({
    name: "Code Crafters",
    hackathon: hackathon._id,
    leader: participantA._id,
    members: [
      { user: participantA._id, isLeader: true },
      { user: participantB._id, isLeader: false }
    ],
    inviteCode: "CODE-A1B2C3"
  });

  await Registration.updateMany(
    { _id: { $in: registrations.map((item) => item._id) } },
    { team: team._id }
  );

  const submission = await Submission.create({
    hackathon: hackathon._id,
    team: team._id,
    submittedBy: participantA._id,
    projectName: "CampusConnect AI",
    problemStatement: "Colleges need a better way to centralize student support and event updates.",
    solution: "An AI-assisted campus experience platform.",
    description: "A full-stack product for announcements, peer support, and smart recommendations.",
    githubUrl: "https://github.com/example/campusconnect-ai",
    liveDemoUrl: "https://campusconnect-ai.vercel.app",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    screenshots: ["https://placehold.co/600x400"],
    presentationUrl: "https://example.com/presentation.pdf",
    demoVideoUrl: "https://youtube.com/watch?v=demo"
  });

  await Review.create({
    hackathon: hackathon._id,
    submission: submission._id,
    judge: judge._id,
    scores: {
      innovation: 9,
      technicalComplexity: 8,
      userInterface: 8,
      functionality: 9,
      scalability: 8,
      documentation: 9,
      presentation: 8
    },
    comments: "Strong product thinking and solid execution.",
    totalScore: 59
  });

  console.log("Seed data created successfully.");
  console.log("Demo users:");
  console.log("admin@hackhub.com / Password123");
  console.log("organizer@hackhub.com / Password123");
  console.log("judge@hackhub.com / Password123");
  console.log("participant1@hackhub.com / Password123");

  await mongoose.connection.close();
};

run().catch(async (error) => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});
