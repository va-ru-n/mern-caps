import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../../api/client";
import StatCard from "../../components/StatCard";

export default function ParticipantDashboard() {
  const [stats, setStats] = useState({});
  const [hackathons, setHackathons] = useState([]);

  useEffect(() => {
    Promise.all([client.get("/dashboard"), client.get("/hackathons")])
      .then(([dashboardResponse, hackathonsResponse]) => {
        setStats(dashboardResponse.data.stats);
        setHackathons(hackathonsResponse.data.hackathons);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Registered Hackathons" value={stats.registeredHackathons || 0} />
        <StatCard label="My Teams" value={stats.teams || 0} />
        <StatCard label="My Submissions" value={stats.submissions || 0} />
        <StatCard label="Results Available" value={stats.resultsAvailable || 0} />
      </div>

      <div className="panel p-6">
        <h2 className="text-2xl font-bold text-white">Active Opportunities</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {hackathons.map((hackathon) => (
            <div key={hackathon._id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-xl font-semibold text-white">{hackathon.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{hackathon.description}</p>
              <div className="mt-5 flex gap-3">
                <Link to={`/hackathons/${hackathon._id}`} className="button-primary">
                  Details
                </Link>
                <Link to={`/team/${hackathon._id}`} className="button-secondary">
                  Team
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
