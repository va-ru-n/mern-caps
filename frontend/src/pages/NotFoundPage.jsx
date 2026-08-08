import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <div className="panel p-10">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-200">404</p>
        <h1 className="mt-4 text-4xl font-bold text-white">Page not found</h1>
        <p className="mt-4 text-slate-400">The route you requested does not exist. Use the main navigation to get back on track.</p>
        <Link to="/" className="button-primary mt-8">
          Go Home
        </Link>
      </div>
    </div>
  );
}
