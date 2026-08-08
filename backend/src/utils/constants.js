export const ROLES = {
  ADMIN: "admin",
  ORGANIZER: "organizer",
  PARTICIPANT: "participant",
  JUDGE: "judge"
};

export const REGISTRATION_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  CANCELLED: "cancelled"
};

export const SUBMISSION_STATUS = {
  PENDING: "pending",
  UNDER_REVIEW: "under_review",
  APPROVED: "approved",
  REJECTED: "rejected"
};

export const USER_STATUS = {
  ACTIVE: "active",
  BLOCKED: "blocked"
};

export const SCORE_FIELDS = [
  "innovation",
  "technicalComplexity",
  "userInterface",
  "functionality",
  "scalability",
  "documentation",
  "presentation"
];
