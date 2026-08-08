import { useState } from "react";
import client from "../api/client";
import FormField from "../components/FormField";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    college: user?.college || "",
    bio: user?.bio || "",
    avatar: user?.avatar || "",
    skills: user?.skills?.join(", ") || ""
  });
  const [message, setMessage] = useState("");

  const saveProfile = async (event) => {
    event.preventDefault();
    const response = await client.put("/auth/profile", {
      ...form,
      skills: form.skills.split(",").map((item) => item.trim()).filter(Boolean)
    });
    setUser(response.data.user);
    setMessage("Profile updated successfully.");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="panel p-8">
        <h1 className="text-3xl font-bold text-white">Profile</h1>
        <p className="mt-2 text-sm text-slate-400">Keep your participant, organizer, judge, or admin profile updated.</p>
        <form className="mt-8 grid gap-5 md:grid-cols-2" onSubmit={saveProfile}>
          <FormField label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <FormField label="College" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
          <FormField label="Avatar URL" value={form.avatar} onChange={(e) => setForm({ ...form, avatar: e.target.value })} className="md:col-span-2" />
          <FormField label="Skills (comma separated)" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} className="md:col-span-2" />
          <div className="md:col-span-2">
            <FormField as="textarea" label="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          </div>
          <button type="submit" className="button-primary md:col-span-2">
            Save Profile
          </button>
        </form>
        {message && <p className="mt-5 text-sm text-emerald-300">{message}</p>}
      </div>
    </div>
  );
}
