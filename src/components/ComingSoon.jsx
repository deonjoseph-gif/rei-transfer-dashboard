export default function ComingSoon({ title, description, onBack }) {
  return (
    <div className="space-y-5">
      {/* Back link */}
      {onBack && (
        <button
          onClick={onBack}
          className="text-[12px] text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1"
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
      )}

      {/* Card */}
      <div className="bg-[#111827] rounded-lg border border-[#1E293B] p-8 max-w-2xl">
        {/* Badge */}
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium bg-amber-500/8 text-amber-400 border border-amber-500/20 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          Coming Soon
        </span>

        {/* Title */}
        <h1 className="text-[17px] font-semibold text-slate-100 mt-2">{title}</h1>

        {/* Description */}
        <p className="text-[13px] text-slate-400 mt-2 leading-relaxed max-w-lg">{description}</p>

        {/* Divider */}
        <div className="border-t border-[#1E293B] mt-6 pt-4">
          <p className="text-[11px] text-slate-600">
            This page is under development and will be available in a future release.
          </p>
        </div>
      </div>
    </div>
  );
}
