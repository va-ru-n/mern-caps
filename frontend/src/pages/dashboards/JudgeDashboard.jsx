import { useEffect, useState } from "react";
import client from "../../api/client";
import EmptyState from "../../components/EmptyState";
import FormField from "../../components/FormField";
import StatCard from "../../components/StatCard";

const scoreKeys = [
  "innovation",
  "technicalComplexity",
  "userInterface",
  "functionality",
  "scalability",
  "documentation",
  "presentation"
];

export default function JudgeDashboard() {
  const [stats, setStats] = useState({});
  const [submissions, setSubmissions] = useState([]);
  const [activeId, setActiveId] = useState("");
  const [comment, setComment] = useState("");
  const [scores, setScores] = useState(
    scoreKeys.reduce((acc, key) => ({ ...acc, [key]: 0 }), {})
  );
  const [message, setMessage] = useState("");

  const load = async () => {
    const [dashboardResponse, assignedResponse] = await Promise.all([
      client.get("/dashboard"),
      client.get("/reviews/assigned")
    ]);
    setStats(dashboardResponse.data.stats);
    setSubmissions(assignedResponse.data.submissions);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const submitReview = async (event) => {
    event.preventDefault();
    await client.post(`/reviews/${activeId}`, { scores, comments: comment });
    setMessage("Evaluation submitted successfully.");
    setActiveId("");
    setComment("");
    setScores(scoreKeys.reduce((acc, key) => ({ ...acc, [key]: 0 }), {}));
    await load();
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-5 md:grid-cols-3">
        <StatCard label="Assigned Projects" value={stats.assignedProjects || 0} />
        <StatCard label="Pending Reviews" value={stats.pendingReviews || 0} />
        <StatCard label="Completed Reviews" value={stats.completedReviews || 0} />
      </div>

      <div className="grid gap-8 xl:grid-cols-[1fr_420px]">
        <div className="panel p-6">
          <h2 className="text-2xl font-bold text-white">Assigned Projects</h2>
          {submissions.length === 0 ? (
            <div className="mt-6">
              <EmptyState title="No assigned projects" description="Once an organizer assigns you to a hackathon, submissions will appear here." />
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {submissions.map((submission) => (
                <div key={submission._id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{submission.projectName}</h3>
                      <p className="mt-2 text-sm text-slate-400">
                        {submission.team?.name} · {submission.hackathon?.title}
                      </p>
                      <p className="mt-2 text-xs uppercase tracking-[0.25em] text-brand-200">
                        {submission.reviewStatus}
                      </p>
                    </div>
                    <button type="button" className="button-primary" onClick={() => setActiveId(submission._id)}>
                      Review
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel p-6">
          <h2 className="text-2xl font-bold text-white">Submit Evaluation</h2>
          <form className="mt-5 space-y-4" onSubmit={submitReview}>
            <label className="block space-y-2">
              <span className="text-sm text-slate-300">Submission ID</span>
              <input className="input" value={activeId} onChange={(e) => setActiveId(e.target.value)} required />
            </label>
            {scoreKeys.map((key) => (
              <FormField
                key={key}
                label={`${key} (0-10)`}
                type="number"
                min="0"
                max="10"
                value={scores[key]}
                onChange={(e) => setScores({ ...scores, [key]: Number(e.target.value) })}
                required
              />
            ))}
            <FormField as="textarea" label="Comments" value={comment} onChange={(e) => setComment(e.target.value)} />
            <button type="submit" className="button-primary w-full">
              Submit Review
            </button>
            {message && <p className="text-sm text-emerald-300">{message}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}
