export function formatCurrency(num) {
  if (num >= 1000) {
    return "$" + (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return "$" + num.toLocaleString();
}

export function formatCurrencyFull(num) {
  return "$" + num.toLocaleString();
}

export function formatPercent(num) {
  return num.toFixed(1) + "%";
}

export function formatNumber(num) {
  return num.toLocaleString();
}

// ── Shared Recharts styling ──

export const TOOLTIP_STYLE = {
  background: "#111827",
  border: "1px solid #1E293B",
  borderRadius: 6,
  color: "#CBD5E1",
  fontSize: 12,
};

export const GRID_STROKE = "#1E293B";

export const AXIS_TICK = { fill: "#475569", fontSize: 11 };
