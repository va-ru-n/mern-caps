export default function FormField({ label, as = "input", className = "", ...props }) {
  if (as === "textarea") {
    return (
      <label className="block space-y-2">
        <span className="text-sm text-slate-300">{label}</span>
        <textarea className={`input min-h-32 ${className}`} {...props} />
      </label>
    );
  }

  return (
    <label className="block space-y-2">
      <span className="text-sm text-slate-300">{label}</span>
      <input className={`input ${className}`} {...props} />
    </label>
  );
}
