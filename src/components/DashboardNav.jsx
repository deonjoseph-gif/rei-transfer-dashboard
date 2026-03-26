import { useState, useRef, useEffect, useMemo } from "react";
import { allClients } from "../data/csDataV2";
import { getClientActiveServiceCount, hasClientPitchedServices, hasClientDeclinedServices } from "../data/expansionData";

// ── SVG Icons (inline, no external deps) ──────────────────────────────────────
function GridIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  );
}

function ClipboardIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  );
}

function TrendingIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  );
}

function GearIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function PersonIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

function ChevronIcon({ className = "w-3 h-3", open = false }) {
  return (
    <svg
      className={`${className} transition-transform duration-150 ${open ? "rotate-180" : ""}`}
      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function MenuIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function CloseIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

// ── Notification Dot ──────────────────────────────────────────────────────────
function NotifDot({ color = "bg-red-500", pulse = true }) {
  return (
    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${color} ${pulse ? "animate-pulse" : ""}`} />
  );
}

// ── Desktop Dropdown Group ────────────────────────────────────────────────────
function NavGroup({ label, icon: Icon, items, activeDashboard, onSwitch, isOpen, onToggle, onClose, groupDot }) {
  const ref = useRef(null);
  const isGroupActive = items.some(item => item.id === activeDashboard);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={onToggle}
        className={`flex items-center gap-1.5 px-3 py-3 text-[13px] font-medium transition-colors relative ${
          isGroupActive
            ? "text-slate-100"
            : "text-slate-500 hover:text-slate-300"
        }`}
      >
        <Icon className="w-3.5 h-3.5" />
        {groupDot && <NotifDot color={groupDot.color} pulse={groupDot.pulse} />}
        {label}
        <ChevronIcon className="w-2.5 h-2.5 ml-0.5" open={isOpen} />
        {isGroupActive && (
          <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-blue-500 rounded-t-full" />
        )}
      </button>

      {/* Dropdown panel */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-0.5 w-56 bg-[#111827] border border-[#1E293B] rounded-lg shadow-xl shadow-black/40 py-1 z-50">
          {items.map(item => {
            const isActive = activeDashboard === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { onSwitch(item.id); onClose(); }}
                className={`w-full text-left px-4 py-2.5 text-[12px] font-medium transition-colors flex items-center gap-2.5 ${
                  isActive
                    ? "text-blue-400 bg-blue-500/5"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]"
                }`}
              >
                {item.dot && <NotifDot color={item.dot.color} pulse={item.dot.pulse} />}
                <span className="flex-1">{item.label}</span>
                {isActive && (
                  <span className="w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Mobile Accordion Group ────────────────────────────────────────────────────
function MobileGroup({ label, icon: Icon, items, activeDashboard, onSwitch, groupDot, onCloseMenu }) {
  const [expanded, setExpanded] = useState(false);
  const isGroupActive = items.some(item => item.id === activeDashboard);

  return (
    <div className="border-b border-[#1E293B] last:border-0">
      <button
        onClick={() => setExpanded(!expanded)}
        className={`w-full flex items-center gap-3 px-4 py-3 text-[13px] font-medium transition-colors ${
          isGroupActive ? "text-slate-100" : "text-slate-400"
        }`}
      >
        <Icon className="w-4 h-4" />
        {groupDot && <NotifDot color={groupDot.color} pulse={groupDot.pulse} />}
        <span className="flex-1 text-left">{label}</span>
        <ChevronIcon className="w-3 h-3" open={expanded} />
      </button>
      {expanded && (
        <div className="pb-2">
          {items.map(item => {
            const isActive = activeDashboard === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { onSwitch(item.id); onCloseMenu(); }}
                className={`w-full text-left pl-12 pr-4 py-2 text-[12px] font-medium transition-colors flex items-center gap-2.5 ${
                  isActive
                    ? "text-blue-400 bg-blue-500/5"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {item.dot && <NotifDot color={item.dot.color} pulse={item.dot.pulse} />}
                <span className="flex-1">{item.label}</span>
                {isActive && <span className="w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Main Navigation ───────────────────────────────────────────────────────────
export default function DashboardNav({
  activeDashboard,
  onSwitch,
  clickupConnected = false,
  systemDown = false,
  anyRedScorecard = false,
  ceoHireComplete = false,
}) {
  const [openGroup, setOpenGroup] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenGroup(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Upsell candidate count for badge
  const upsellCount = useMemo(() => allClients.filter(c =>
    c.lifecycleMonth >= 3 && !c.onboarding && c.status === 'green' &&
    getClientActiveServiceCount(c.id) === 0 && !hasClientPitchedServices(c.id) && !hasClientDeclinedServices(c.id)
  ).length, []);

  // Navigation groups
  const groups = [
    {
      id: "operations",
      label: "Operations",
      icon: GridIcon,
      groupDot: null,
      items: [
        { id: "ceo", label: "CEO Overview" },
        { id: "sales", label: "Sales Pipeline" },
        { id: "cs", label: "Client Success" },
        { id: "marketing", label: "Marketing" },
        { id: "admin", label: "Admin" },
      ],
    },
    {
      id: "accountability",
      label: "Accountability",
      icon: ClipboardIcon,
      groupDot: anyRedScorecard ? { color: "bg-red-500", pulse: true } : null,
      items: [
        {
          id: "scorecards",
          label: "Scorecards",
          dot: anyRedScorecard ? { color: "bg-red-500", pulse: true } : null,
        },
        { id: "weekly-reports", label: "Weekly Reports", dot: (() => {
          if (new Date().getDay() !== 1) return null;
          const now = new Date();
          const monday = new Date(now);
          monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
          const viewed = localStorage.getItem("weeklyReportLastViewed");
          if (viewed === monday.toISOString().split("T")[0]) return null;
          return { color: "bg-blue-500", pulse: true };
        })() },
      ],
    },
    {
      id: "growth",
      label: "Growth",
      icon: TrendingIcon,
      groupDot: upsellCount > 0 ? { color: "bg-emerald-500", pulse: false } : null,
      items: [
        { id: "referrals", label: "Referral Partner Portal" },
        { id: "service-expansion", label: "Service Expansion", dot: upsellCount > 0 ? { color: "bg-emerald-500", pulse: false } : null },
      ],
    },
    {
      id: "settings",
      label: "Settings",
      icon: GearIcon,
      groupDot: systemDown ? { color: "bg-red-500", pulse: true } : null,
      items: [
        { id: "kpi-config", label: "KPI Configuration" },
        { id: "telegram", label: "Telegram" },
        {
          id: "clickup",
          label: "ClickUp",
          dot: { color: clickupConnected ? "bg-emerald-500" : "bg-amber-500", pulse: false },
        },
        {
          id: "system-health",
          label: "System Health",
          dot: systemDown ? { color: "bg-red-500", pulse: true } : null,
        },
      ],
    },
  ];

  // CEO Hub standalone item
  const ceoHubActive = activeDashboard === "ceo-onboarding";

  function toggleGroup(groupId) {
    setOpenGroup(prev => prev === groupId ? null : groupId);
  }

  function closeDropdowns() {
    setOpenGroup(null);
  }

  return (
    <nav ref={navRef} className="border-b border-[#1E293B] mb-6">
      {/* ── Desktop Nav ──────────────────────────────────────────────── */}
      <div className="hidden md:flex items-center">
        {/* Brand */}
        <div className="flex items-center gap-2.5 pr-5 mr-1 border-r border-[#1E293B]">
          <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-[11px] font-bold leading-none">R</span>
          </div>
          <span className="text-[13px] font-semibold text-slate-300 tracking-tight whitespace-nowrap">
            REI Transfer
          </span>
        </div>

        {/* Dropdown groups */}
        <div className="flex items-center flex-1">
          {groups.map(group => (
            <NavGroup
              key={group.id}
              label={group.label}
              icon={group.icon}
              items={group.items}
              activeDashboard={activeDashboard}
              onSwitch={onSwitch}
              isOpen={openGroup === group.id}
              onToggle={() => toggleGroup(group.id)}
              onClose={closeDropdowns}
              groupDot={group.groupDot}
            />
          ))}
        </div>

        {/* CEO Hub — standalone */}
        <div className="pl-3 border-l border-[#1E293B]">
          <button
            onClick={() => { onSwitch("ceo-onboarding"); closeDropdowns(); }}
            className={`flex items-center gap-1.5 px-3 py-3 text-[13px] font-medium transition-colors relative ${
              ceoHubActive
                ? "text-slate-100"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            <PersonIcon className="w-3.5 h-3.5" />
            {!ceoHireComplete && (
              <NotifDot color="bg-amber-500" pulse={true} />
            )}
            CEO Hub
            {ceoHubActive && (
              <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-blue-500 rounded-t-full" />
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile Nav ───────────────────────────────────────────────── */}
      <div className="md:hidden flex items-center justify-between py-2">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-[11px] font-bold leading-none">R</span>
          </div>
          <span className="text-[13px] font-semibold text-slate-300 tracking-tight">
            REI Transfer
          </span>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-slate-400 hover:text-slate-200 transition-colors"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile slide-out */}
      {mobileOpen && (
        <div className="md:hidden bg-[#111827] border-t border-[#1E293B] rounded-b-lg mb-2">
          {groups.map(group => (
            <MobileGroup
              key={group.id}
              label={group.label}
              icon={group.icon}
              items={group.items}
              activeDashboard={activeDashboard}
              onSwitch={onSwitch}
              groupDot={group.groupDot}
              onCloseMenu={() => setMobileOpen(false)}
            />
          ))}

          {/* CEO Hub mobile */}
          <button
            onClick={() => { onSwitch("ceo-onboarding"); setMobileOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 text-[13px] font-medium transition-colors ${
              ceoHubActive ? "text-slate-100 bg-blue-500/5" : "text-slate-400"
            }`}
          >
            <PersonIcon className="w-4 h-4" />
            {!ceoHireComplete && <NotifDot color="bg-amber-500" pulse={true} />}
            <span className="flex-1 text-left">CEO Hub</span>
          </button>
        </div>
      )}
    </nav>
  );
}
