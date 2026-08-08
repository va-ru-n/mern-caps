import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import client from "../api/client";
import EmptyState from "../components/EmptyState";

export default function LeaderboardPage() {
  const { id } = useParams();
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    client.get(`/hackathons/${id}/leaderboard`).then((response) => setLeaderboard(response.data.leaderboard));
  }, [id]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="panel p-8">
        <h1 className="text-3xl font-bold text-white">Leaderboard</h1>
        <p className="mt-2 text-sm text-slate-400">Ranking teams by average total score across judge reviews.</p>

        {leaderboard.length === 0 ? (
          <div className="mt-8">
            <EmptyState title="Leaderboard not ready" description="Results will appear once judges submit reviews and the organizer publishes them." />
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="px-4 py-3">Rank</th>
                  <th className="px-4 py-3">Team Name</th>
                  <th className="px-4 py-3">Project Name</th>
                  <th className="px-4 py-3">Total Score</th>
                  <th className="px-4 py-3">Position</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((row) => (
                  <tr key={`${row.rank}-${row.teamName}`} className="border-t border-white/10 text-slate-200">
                    <td className="px-4 py-4">{row.rank}</td>
                    <td className="px-4 py-4 font-semibold">{row.teamName}</td>
                    <td className="px-4 py-4">{row.projectName}</td>
                    <td className="px-4 py-4">{row.totalScore}</td>
                    <td className="px-4 py-4">{row.position}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
