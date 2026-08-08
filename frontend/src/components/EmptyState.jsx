export default function EmptyState({ title, description }) {
  return (
    <div className="panel p-8 text-center">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm text-slate-400">{description}</p>
    </div>
  );
}
