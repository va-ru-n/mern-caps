import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client";
import EmptyState from "../components/EmptyState";
import FormField from "../components/FormField";
import StatusBadge from "../components/StatusBadge";
import { formatDate } from "../utils/formatters";

const initialFilters = {
  search: "",
  mode: "",
  theme: "",
  registration: "",
  status: ""
};

export default function HackathonsPage() {
  const [filters, setFilters] = useState(initialFilters);
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHackathons = async () => {
      setLoading(true);
      const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
      const response = await client.get("/hackathons", { params });
      setHackathons(response.data.hackathons);
      setLoading(false);
    };

    fetchHackathons().catch(() => setLoading(false));
  }, [filters]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white">Hackathon Listings</h1>
          <p className="mt-3 text-slate-400">Search, filter, and explore registration-ready events.</p>
        </div>
      </div>

      <div className="panel mt-8 grid gap-4 p-5 md:grid-cols-5">
        <FormField label="Search" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
        <label className="space-y-2">
          <span className="text-sm text-slate-300">Mode</span>
          <select className="input" value={filters.mode} onChange={(e) => setFilters({ ...filters, mode: e.target.value })}>
            <option value="">All</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
          </select>
        </label>
        <FormField label="Theme" value={filters.theme} onChange={(e) => setFilters({ ...filters, theme: e.target.value })} />
        <label className="space-y-2">
          <span className="text-sm text-slate-300">Registration</span>
          <select className="input" value={filters.registration} onChange={(e) => setFilters({ ...filters, registration: e.target.value })}>
            <option value="">All</option>
            <option value="open">Open</option>
            <option value="closed">Closed</option>
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm text-slate-300">Status</span>
          <select className="input" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
            <option value="">All</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
          </select>
        </label>
      </div>

      {loading ? (
        <p className="mt-10 text-slate-400">Loading hackathons...</p>
      ) : hackathons.length === 0 ? (
        <div className="mt-10">
          <EmptyState title="No hackathons found" description="Try adjusting your search and filter combination." />
        </div>
      ) : (
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {hackathons.map((hackathon) => (
            <article key={hackathon._id} className="panel overflow-hidden">
              <div className="h-40 bg-gradient-to-r from-brand-600/30 via-cyan-500/20 to-accent/25" />
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-white">{hackathon.title}</h2>
                    <p className="mt-2 text-sm text-slate-400">{hackathon.theme} · {hackathon.mode}</p>
                  </div>
                  <StatusBadge status={hackathon.computedStatus} />
                </div>
                <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-300">{hackathon.description}</p>
                <div className="mt-5 grid gap-3 text-sm text-slate-400 sm:grid-cols-2">
                  <p>Venue: {hackathon.venue}</p>
                  <p>Prize: {hackathon.prizePool}</p>
                  <p>Start: {formatDate(hackathon.startDate)}</p>
                  <p>Deadline: {formatDate(hackathon.registrationDeadline)}</p>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <Link to={`/hackathons/${hackathon._id}`} className="button-primary">
                    View details
                  </Link>
                  <Link to={`/hackathons/${hackathon._id}/leaderboard`} className="button-secondary">
                    Leaderboard
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
