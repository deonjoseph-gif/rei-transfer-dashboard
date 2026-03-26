export default function KpiCard({ label, value, subtitle, status }) {
  const statusColors = {
    good: "text-emerald-500",
    warning: "text-amber-500",
    bad: "text-red-500",
    neutral: "text-slate-200",
  };

  const color = statusColors[status] || statusColors.neutral;

  return (
    <div className="flex flex-col">
      <span className="text-[11px] text-slate-500 uppercase tracking-[0.06em] mb-1">
        {label}
      </span>
      <span className={`text-2xl font-semibold tabular-nums ${color}`}>
        {value}
      </span>
      {subtitle && (
        <span className="text-[11px] text-slate-600 mt-1">{subtitle}</span>
      )}
    </div>
  );
}
