import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import { useAuth } from "../context/AuthContext";

export default function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    role: "participant"
  });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      await signup(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed.");
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="panel p-8">
        <h1 className="text-3xl font-bold text-white">Create account</h1>
        <p className="mt-2 text-sm text-slate-400">Participants, judges, organizers, and admins all use one secure auth system.</p>
        <form className="mt-8 grid gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
          <FormField label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <FormField label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <FormField label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <FormField label="College" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
          <label className="block space-y-2 md:col-span-2">
            <span className="text-sm text-slate-300">Role</span>
            <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="participant">Participant</option>
              <option value="judge">Judge</option>
              <option value="organizer">Organizer</option>
            </select>
          </label>
          {error && <p className="text-sm text-rose-300 md:col-span-2">{error}</p>}
          <button type="submit" className="button-primary md:col-span-2">
            Sign up
          </button>
        </form>
        <p className="mt-6 text-sm text-slate-400">
          Already registered? <Link to="/login" className="text-brand-300">Login here</Link>
        </p>
      </div>
    </div>
  );
}
