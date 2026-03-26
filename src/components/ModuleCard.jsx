export default function ModuleCard({ title, children, className = "", onNavigate, navigateLabel }) {
  return (
    <div
      className={`bg-[#111827] rounded-lg border border-[#1E293B] ${className}`}
    >
      {title && (
        <div className="px-5 py-3 border-b border-[#1E293B] flex items-center justify-between">
          <h2 className="text-[11px] font-semibold text-slate-500 uppercase tracking-[0.08em]">
            {title}
          </h2>
          {onNavigate && (
            <button
              onClick={onNavigate}
              className="text-[11px] text-blue-400 hover:text-blue-300 font-medium transition-colors flex items-center gap-1 group"
            >
              {navigateLabel || "View Details"}
              <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}
