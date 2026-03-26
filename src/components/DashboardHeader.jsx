export default function DashboardHeader({ lastUpdated, subtitle }) {
  const date = new Date(lastUpdated);
  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  const dateStr = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="flex items-center justify-between mb-5">
      {subtitle && (
        <h1 className="text-lg font-semibold text-slate-200 tracking-tight">
          {subtitle}
        </h1>
      )}
      <div className="flex items-center gap-2 ml-auto">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        <span className="text-[11px] text-slate-500">
          {dateStr} · Synced {time}
        </span>
      </div>
    </div>
  );
}
