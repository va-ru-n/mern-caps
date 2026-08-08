import { useEffect, useState } from "react";
import client from "../../api/client";
import StatCard from "../../components/StatCard";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);

  const load = async () => {
    const [dashboardResponse, usersResponse] = await Promise.all([
      client.get("/dashboard"),
      client.get("/admin/users")
    ]);
    setStats(dashboardResponse.data.stats);
    setUsers(usersResponse.data.users);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const toggleBlock = async (id) => {
    await client.put(`/admin/users/${id}/toggle-block`);
    await load();
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total Users" value={stats.users || 0} />
        <StatCard label="Total Hackathons" value={stats.hackathons || 0} />
        <StatCard label="Total Teams" value={stats.teams || 0} />
        <StatCard label="Total Projects" value={stats.submissions || 0} />
        <StatCard label="Total Reviews" value={stats.reviews || 0} />
      </div>

      <div className="panel p-6">
        <h2 className="text-2xl font-bold text-white">Manage Users</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-400">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="border-t border-white/10">
                  <td className="px-4 py-4 text-white">{user.name}</td>
                  <td className="px-4 py-4 text-slate-300">{user.email}</td>
                  <td className="px-4 py-4 text-slate-300">{user.role}</td>
                  <td className="px-4 py-4 text-slate-300">{user.status}</td>
                  <td className="px-4 py-4">
                    <button type="button" className="button-secondary" onClick={() => toggleBlock(user._id)}>
                      Block / Unblock
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
