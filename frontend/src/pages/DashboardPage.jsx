import { useAuth } from "../context/AuthContext";
import AdminDashboard from "./dashboards/AdminDashboard";
import JudgeDashboard from "./dashboards/JudgeDashboard";
import OrganizerDashboard from "./dashboards/OrganizerDashboard";
import ParticipantDashboard from "./dashboards/ParticipantDashboard";

export default function DashboardPage() {
  const { user } = useAuth();

  const components = {
    admin: <AdminDashboard />,
    organizer: <OrganizerDashboard />,
    judge: <JudgeDashboard />,
    participant: <ParticipantDashboard />
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-200">Dashboard</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Welcome back, {user?.name}</h1>
        <p className="mt-2 text-slate-400">Logged in as {user?.role}. The features shown here depend on your role in the platform.</p>
      </div>
      {components[user?.role] || <ParticipantDashboard />}
    </div>
  );
}
