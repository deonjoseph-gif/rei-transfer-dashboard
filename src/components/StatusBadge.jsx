export default function StatusBadge({ status, label, count }) {
  const colors = {
    green: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    yellow: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    red: "bg-red-500/10 text-red-500 border-red-500/20",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${colors[status]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {count !== undefined && (
        <span className="font-semibold tabular-nums">{count}</span>
      )}
      {label}
    </span>
  );
}
