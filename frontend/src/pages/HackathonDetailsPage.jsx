import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import client from "../api/client";
import EmptyState from "../components/EmptyState";
import FormField from "../components/FormField";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../utils/formatters";

export default function HackathonDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [hackathon, setHackathon] = useState(null);
  const [judges, setJudges] = useState([]);
  const [platformUsers, setPlatformUsers] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [message, setMessage] = useState("");
  const [judgeIds, setJudgeIds] = useState("");

  useEffect(() => {
    client
      .get(`/hackathons/${id}`)
      .then((response) => setHackathon(response.data.hackathon));
  }, [id]);

  const loadRegistrations = async () => {
    if (!hackathon?._id || !["organizer", "admin"].includes(user?.role)) return;
    const response = await client.get(`/registrations/${hackathon._id}`);
    setRegistrations(response.data.registrations || []);
  };

  const loadSubmissions = async () => {
    if (!hackathon?._id || !["organizer", "admin"].includes(user?.role)) return;
    const response = await client.get(
      `/submissions/hackathon/${hackathon._id}`,
    );
    setSubmissions(response.data.submissions || []);
  };

  useEffect(() => {
    if (!user || !["organizer", "admin"].includes(user.role)) return;
    client
      .get("/auth/judges")
      .then((response) => {
        setPlatformUsers(response.data.judges);
      })
      .catch(() => {});
  }, [user]);

  useEffect(() => {
    if (hackathon?.judges) {
      setJudges(hackathon.judges);
      setJudgeIds(
        hackathon.judges
          .map((judge) => (typeof judge === "string" ? judge : judge._id))
          .filter(Boolean)
          .join(", "),
      );
    }
  }, [hackathon]);

  useEffect(() => {
    Promise.all([loadRegistrations(), loadSubmissions()]).catch(() => {
      setRegistrations([]);
      setSubmissions([]);
    });
  }, [hackathon?._id, user?.role]);

  const register = async () => {
    await client.post(`/registrations/${id}`);
    setMessage("Registration request submitted successfully.");
  };

  const publishResults = async () => {
    await client.post(`/hackathons/${id}/publish-results`);
    setMessage("Results published. Leaderboard is now updated.");
  };

  const assignJudges = async () => {
    const ids = judgeIds
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const response = await client.put(`/hackathons/${id}/judges`, {
      judgeIds: ids,
    });

    const updatedJudges = response.data.hackathon?.judges || [];
    setJudges(updatedJudges);
    setJudgeIds(
      updatedJudges
        .map((judge) => (typeof judge === "string" ? judge : judge._id))
        .filter(Boolean)
        .join(", "),
    );
    setHackathon((current) =>
      current ? { ...current, judges: updatedJudges } : current,
    );
    setMessage("Judges assigned successfully.");
  };

  const updateRegistrationStatus = async (registrationId, status) => {
    await client.put(`/registrations/status/${registrationId}`, { status });
    setMessage(
      status === "approved"
        ? "Registration approved."
        : "Registration rejected.",
    );
    await loadRegistrations();
  };

  const updateSubmissionStatus = async (submissionId, status) => {
    await client.patch(`/submissions/${submissionId}/status`, { status });
    setMessage(
      status === "approved"
        ? "Submission approved."
        : "Submission marked as rejected.",
    );
    await loadSubmissions();
  };

  if (!hackathon) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-slate-300">
        Loading hackathon details...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <section className="panel overflow-hidden">
        <div className="h-52 bg-gradient-to-r from-brand-600/40 via-sky-500/20 to-accent/30" />
        <div className="grid gap-8 p-8 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={hackathon.computedStatus} />
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
                {hackathon.mode}
              </span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
                {hackathon.theme}
              </span>
            </div>
            <h1 className="mt-5 text-4xl font-bold text-white">
              {hackathon.title}
            </h1>
            <p className="mt-5 text-base leading-8 text-slate-300">
              {hackathon.description}
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="panel p-5">
                <p className="text-sm text-slate-400">Organizer</p>
                <p className="mt-2 font-semibold text-white">
                  {hackathon.organizer?.name}
                </p>
              </div>
              <div className="panel p-5">
                <p className="text-sm text-slate-400">Venue</p>
                <p className="mt-2 font-semibold text-white">
                  {hackathon.venue}
                </p>
              </div>
              <div className="panel p-5">
                <p className="text-sm text-slate-400">Timeline</p>
                <p className="mt-2 text-white">
                  {formatDate(hackathon.startDate)} -{" "}
                  {formatDate(hackathon.endDate)}
                </p>
              </div>
              <div className="panel p-5">
                <p className="text-sm text-slate-400">Prize pool</p>
                <p className="mt-2 font-semibold text-white">
                  {hackathon.prizePool}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="panel p-6">
                <h2 className="text-xl font-semibold text-white">Rules</h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  {hackathon.rules?.map((rule) => (
                    <li key={rule}>• {rule}</li>
                  ))}
                </ul>
              </div>
              <div className="panel p-6">
                <h2 className="text-xl font-semibold text-white">
                  Judging Criteria
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  {hackathon.judgingCriteria?.map((criterion) => (
                    <li key={criterion}>• {criterion}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="panel p-6">
              <h2 className="text-xl font-semibold text-white">
                Quick Actions
              </h2>
              <div className="mt-5 grid gap-3">
                {user?.role === "participant" && (
                  <>
                    <button
                      type="button"
                      className="button-primary"
                      onClick={register}
                    >
                      Register for Hackathon
                    </button>
                    <Link
                      to={`/team/${hackathon._id}`}
                      className="button-secondary"
                    >
                      Manage Team
                    </Link>
                  </>
                )}
                <Link
                  to={`/hackathons/${hackathon._id}/leaderboard`}
                  className="button-secondary"
                >
                  View Leaderboard
                </Link>
                {["organizer", "admin"].includes(user?.role) && (
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={publishResults}
                  >
                    Publish Results
                  </button>
                )}
              </div>
              {message && (
                <p className="mt-4 text-sm text-emerald-300">{message}</p>
              )}
            </div>

            <div className="panel p-6">
              <h2 className="text-xl font-semibold text-white">
                Platform Stats
              </h2>
              <div className="mt-5 space-y-3 text-sm text-slate-300">
                <p>Registrations: {hackathon.stats?.registrations || 0}</p>
                <p>Teams: {hackathon.stats?.teams || 0}</p>
                <p>Submissions: {hackathon.stats?.submissions || 0}</p>
                <p>
                  Registration deadline:{" "}
                  {formatDate(hackathon.registrationDeadline)}
                </p>
              </div>
            </div>

            {["organizer", "admin"].includes(user?.role) && (
              <div className="panel p-6">
                <h2 className="text-xl font-semibold text-white">
                  Assign Judges
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Enter judge IDs separated by commas.
                </p>
                <div className="mt-4 space-y-4">
                  <FormField
                    label="Judge IDs"
                    value={judgeIds}
                    onChange={(e) => setJudgeIds(e.target.value)}
                  />
                  <button
                    type="button"
                    className="button-primary w-full"
                    onClick={assignJudges}
                  >
                    Save Judge Assignment
                  </button>
                </div>
                <div className="mt-5 space-y-2 text-xs text-slate-400">
                  <p className="font-medium text-slate-200">
                    Currently assigned
                  </p>
                  {judges.length === 0 ? (
                    <p>No judges assigned yet.</p>
                  ) : (
                    judges.map((judge) => (
                      <p key={typeof judge === "string" ? judge : judge._id}>
                        {typeof judge === "string"
                          ? judge
                          : `${judge.name} (${judge.email})`}
                      </p>
                    ))
                  )}
                </div>
                <div className="mt-5 space-y-2 text-xs text-slate-400">
                  <p className="font-medium text-slate-200">Available judges</p>
                  {platformUsers.map((entry) => (
                    <p key={entry._id}>
                      {entry.name} - {entry._id}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {hackathon.winners?.length > 0 && (
        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {hackathon.winners.map((winner) => (
            <div key={winner.position} className="panel p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-brand-200">
                Position {winner.position}
              </p>
              <p className="mt-3 text-xl font-bold text-white">
                {winner.team?.name}
              </p>
            </div>
          ))}
        </section>
      )}

      {hackathon.judges?.length === 0 && (
        <div className="mt-10">
          <EmptyState
            title="No judges assigned yet"
            description="Organizers can assign judges from the details panel."
          />
        </div>
      )}

      {["organizer", "admin"].includes(user?.role) && (
        <>
          <section className="mt-10 panel p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Participant Registrations
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Approve or reject participant registration requests.
                </p>
              </div>
            </div>

            {registrations.length === 0 ? (
              <div className="mt-6">
                <EmptyState
                  title="No registration requests yet"
                  description="Participant requests will appear here once they register."
                />
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {registrations.map((registration) => (
                  <div
                    key={registration._id}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <p className="font-semibold text-white">
                          {registration.user?.name}
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                          {registration.user?.email} ·{" "}
                          {registration.user?.college || "No college provided"}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <StatusBadge status={registration.status} />
                        <button
                          type="button"
                          className="button-primary"
                          onClick={() =>
                            updateRegistrationStatus(
                              registration._id,
                              "approved",
                            )
                          }
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          className="button-secondary"
                          onClick={() =>
                            updateRegistrationStatus(
                              registration._id,
                              "rejected",
                            )
                          }
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="mt-10 panel p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Submissions
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Review team submissions and approve or reject them.
                </p>
              </div>
            </div>

            {submissions.length === 0 ? (
              <div className="mt-6">
                <EmptyState
                  title="No submissions yet"
                  description="Teams will appear here once they submit their projects."
                />
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {submissions.map((submission) => (
                  <div
                    key={submission._id}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <p className="font-semibold text-white">
                          {submission.projectName}
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                          {submission.team?.name} ·{" "}
                          {submission.submittedBy?.name}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <StatusBadge status={submission.status} />
                        <button
                          type="button"
                          className="button-primary"
                          onClick={() =>
                            updateSubmissionStatus(submission._id, "approved")
                          }
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          className="button-secondary"
                          onClick={() =>
                            updateSubmissionStatus(submission._id, "rejected")
                          }
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
