export const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "-";

export const statusTone = (status) => {
  const map = {
    pending: "bg-amber-500/15 text-amber-300",
    approved: "bg-emerald-500/15 text-emerald-300",
    rejected: "bg-rose-500/15 text-rose-300",
    cancelled: "bg-slate-500/15 text-slate-300",
    under_review: "bg-sky-500/15 text-sky-300",
    Upcoming: "bg-sky-500/15 text-sky-300",
    Ongoing: "bg-emerald-500/15 text-emerald-300",
    Completed: "bg-violet-500/15 text-violet-300"
  };
  return map[status] || "bg-white/10 text-white";
};
