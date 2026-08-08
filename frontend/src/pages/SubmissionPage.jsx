import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import client from "../api/client";
import FormField from "../components/FormField";
import StatusBadge from "../components/StatusBadge";

const initialState = {
  projectName: "",
  problemStatement: "",
  solution: "",
  description: "",
  githubUrl: "",
  liveDemoUrl: "",
  techStack: "",
  screenshots: "",
  presentationUrl: "",
  demoVideoUrl: ""
};

export default function SubmissionPage() {
  const { teamId } = useParams();
  const [form, setForm] = useState(initialState);
  const [existing, setExisting] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    client.get(`/submissions/team/${teamId}`).then((response) => {
      const submission = response.data.submission;
      setExisting(submission);
      setForm({
        ...submission,
        techStack: submission.techStack?.join(", ") || "",
        screenshots: submission.screenshots?.join(", ") || ""
      });
    }).catch(() => {});
  }, [teamId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const method = existing ? "put" : "post";
    const response = await client[method](`/submissions/team/${teamId}`, form);
    setExisting(response.data.submission);
    setMessage("Submission saved successfully.");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="panel p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Project Submission</h1>
            <p className="mt-2 text-sm text-slate-400">Create or update the team submission before the deadline.</p>
          </div>
          {existing?.status && <StatusBadge status={existing.status} />}
        </div>

        <form className="mt-8 grid gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
          <FormField label="Project Name" value={form.projectName} onChange={(e) => setForm({ ...form, projectName: e.target.value })} required />
          <FormField label="GitHub Repository" value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} required />
          <FormField label="Live Demo URL" value={form.liveDemoUrl} onChange={(e) => setForm({ ...form, liveDemoUrl: e.target.value })} />
          <FormField label="Tech Stack (comma separated)" value={form.techStack} onChange={(e) => setForm({ ...form, techStack: e.target.value })} />
          <FormField label="Screenshots (comma separated URLs)" value={form.screenshots} onChange={(e) => setForm({ ...form, screenshots: e.target.value })} className="md:col-span-2" />
          <FormField label="Presentation PDF URL" value={form.presentationUrl} onChange={(e) => setForm({ ...form, presentationUrl: e.target.value })} />
          <FormField label="Demo Video URL" value={form.demoVideoUrl} onChange={(e) => setForm({ ...form, demoVideoUrl: e.target.value })} />
          <div className="md:col-span-2">
            <FormField as="textarea" label="Problem Statement" value={form.problemStatement} onChange={(e) => setForm({ ...form, problemStatement: e.target.value })} required />
          </div>
          <div className="md:col-span-2">
            <FormField as="textarea" label="Solution" value={form.solution} onChange={(e) => setForm({ ...form, solution: e.target.value })} required />
          </div>
          <div className="md:col-span-2">
            <FormField as="textarea" label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          </div>
          <button type="submit" className="button-primary md:col-span-2">
            Save Submission
          </button>
        </form>

        {message && <p className="mt-5 text-sm text-emerald-300">{message}</p>}
      </div>
    </div>
  );
}
