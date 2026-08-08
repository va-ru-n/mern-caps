import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../../api/client";
import FormField from "../../components/FormField";
import StatCard from "../../components/StatCard";
import { formatDate } from "../../utils/formatters";

const initialForm = {
  title: "",
  description: "",
  theme: "",
  mode: "Online",
  venue: "",
  startDate: "",
  endDate: "",
  registrationDeadline: "",
  bannerImage: "",
  prizePool: "",
  maxTeamSize: 4,
  rules: "",
  judgingCriteria: ""
};

export default function OrganizerDashboard() {
  const [stats, setStats] = useState({});
  const [hackathons, setHackathons] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");

  const load = async () => {
    const [dashboardResponse, hackathonsResponse] = await Promise.all([
      client.get("/dashboard"),
      client.get("/hackathons")
    ]);
    setStats(dashboardResponse.data.stats);
    setHackathons(hackathonsResponse.data.hackathons);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const createHackathon = async (event) => {
    event.preventDefault();
    await client.post("/hackathons", {
      ...form,
      rules: form.rules.split(",").map((item) => item.trim()).filter(Boolean),
      judgingCriteria: form.judgingCriteria.split(",").map((item) => item.trim()).filter(Boolean)
    });
    setForm(initialForm);
    setMessage("Hackathon created successfully.");
    await load();
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="My Hackathons" value={stats.myHackathons || 0} />
        <StatCard label="Registrations" value={stats.registrations || 0} />
        <StatCard label="Submissions" value={stats.submissions || 0} />
        <StatCard label="Published Winners" value={stats.winnersPublished || 0} />
      </div>

      <div className="grid gap-8 xl:grid-cols-[430px_1fr]">
        <div className="panel p-6">
          <h2 className="text-2xl font-bold text-white">Create Hackathon</h2>
          <form className="mt-5 space-y-4" onSubmit={createHackathon}>
            <FormField label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <FormField as="textarea" label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            <FormField label="Theme" value={form.theme} onChange={(e) => setForm({ ...form, theme: e.target.value })} required />
            <label className="block space-y-2">
              <span className="text-sm text-slate-300">Mode</span>
              <select className="input" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </label>
            <FormField label="Venue" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} required />
            <FormField label="Start Date" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
            <FormField label="End Date" type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required />
            <FormField label="Registration Deadline" type="date" value={form.registrationDeadline} onChange={(e) => setForm({ ...form, registrationDeadline: e.target.value })} required />
            <FormField label="Banner Image URL" value={form.bannerImage} onChange={(e) => setForm({ ...form, bannerImage: e.target.value })} />
            <FormField label="Prize Pool" value={form.prizePool} onChange={(e) => setForm({ ...form, prizePool: e.target.value })} required />
            <FormField label="Maximum Team Size" type="number" value={form.maxTeamSize} onChange={(e) => setForm({ ...form, maxTeamSize: Number(e.target.value) })} required />
            <FormField label="Rules (comma separated)" value={form.rules} onChange={(e) => setForm({ ...form, rules: e.target.value })} />
            <FormField label="Judging Criteria (comma separated)" value={form.judgingCriteria} onChange={(e) => setForm({ ...form, judgingCriteria: e.target.value })} />
            <button type="submit" className="button-primary w-full">
              Save Hackathon
            </button>
            {message && <p className="text-sm text-emerald-300">{message}</p>}
          </form>
        </div>

        <div className="panel p-6">
          <h2 className="text-2xl font-bold text-white">My Events</h2>
          <div className="mt-6 grid gap-5">
            {hackathons.map((hackathon) => (
              <div key={hackathon._id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{hackathon.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{hackathon.theme} · {formatDate(hackathon.startDate)}</p>
                  </div>
                  <Link to={`/hackathons/${hackathon._id}`} className="button-secondary">
                    Manage
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
