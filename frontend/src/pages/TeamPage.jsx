import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import client from "../api/client";
import EmptyState from "../components/EmptyState";
import FormField from "../components/FormField";

export default function TeamPage() {
  const { hackathonId } = useParams();
  const [teams, setTeams] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [createForm, setCreateForm] = useState({ name: "", hackathonId });
  const [inviteCode, setInviteCode] = useState("");

  const loadTeams = async () => {
    const response = await client.get(`/teams/hackathon/${hackathonId}`);
    setTeams(response.data.teams);
  };

  useEffect(() => {
    loadTeams().catch(() => {});
    setCreateForm({ name: "", hackathonId });
    setMessage("");
    setError("");
  }, [hackathonId]);

  const createTeam = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      const response = await client.post("/teams", createForm);
      setMessage("Team created successfully.");
      setCreateForm({ name: "", hackathonId });
      await loadTeams();
      return response.data.team;
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create the team.");
    }
  };

  const joinTeam = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      await client.post("/teams/join", { inviteCode });
      setMessage("Joined team successfully.");
      setInviteCode("");
      await loadTeams();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to join the team.");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[420px_1fr]">
        <div className="space-y-6">
          <div className="panel p-6">
            <h1 className="text-2xl font-bold text-white">Create Team</h1>
            <form className="mt-5 space-y-4" onSubmit={createTeam}>
              <FormField label="Team Name" value={createForm.name} onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })} required />
              <button type="submit" className="button-primary w-full">
                Create Team
              </button>
            </form>
          </div>

          <div className="panel p-6">
            <h2 className="text-2xl font-bold text-white">Join Team</h2>
            <form className="mt-5 space-y-4" onSubmit={joinTeam}>
              <FormField label="Invite Code" value={inviteCode} onChange={(e) => setInviteCode(e.target.value)} required />
              <button type="submit" className="button-secondary w-full">
                Join Existing Team
              </button>
            </form>
          </div>

          {message && <p className="text-sm text-emerald-300">{message}</p>}
          {error && <p className="text-sm text-rose-300">{error}</p>}
        </div>

        <div>
          <h2 className="text-3xl font-bold text-white">Registered Teams</h2>
          {teams.length === 0 ? (
            <div className="mt-8">
              <EmptyState title="No teams created yet" description="Approved participants can create the first team for this hackathon." />
            </div>
          ) : (
            <div className="mt-8 grid gap-5">
              {teams.map((team) => (
                <div key={team._id} className="panel p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{team.name}</h3>
                      <p className="mt-2 text-sm text-slate-400">Leader: {team.leader?.name}</p>
                      <p className="mt-1 text-xs text-slate-500">Invite Code: {team.inviteCode}</p>
                    </div>
                    <Link to={`/submission/${team._id}`} className="button-primary">
                      Submit Project
                    </Link>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {team.members?.map((member) => (
                      <span key={member.user?._id || member.user} className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-200">
                        {member.user?.name} {member.isLeader ? "(Leader)" : ""}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
