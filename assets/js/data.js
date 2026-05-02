/* Veteran Strong — data layer.
   Loads mock.json once per page and exposes formatting helpers. */

const VS_DATA_URL = "assets/data/mock.json";

let _cache = null;

export async function loadData() {
  if (_cache) return _cache;
  const res = await fetch(VS_DATA_URL, { cache: "no-cache" });
  if (!res.ok) throw new Error("Failed to load mock data: " + res.status);
  _cache = await res.json();
  return _cache;
}

export const fmt = {
  money(n) {
    if (n == null) return "—";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);
  },
  percent(n) {
    if (n == null) return "—";
    return new Intl.NumberFormat("en-US", {
      style: "percent",
      maximumFractionDigits: 0,
    }).format(n);
  },
  number(n) {
    if (n == null) return "—";
    return new Intl.NumberFormat("en-US").format(n);
  },
  delta(n) {
    if (n == null || n === 0) return "0";
    return n > 0 ? "+" + n : String(n);
  },
  dateLong(iso) {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  },
  dateMonthYear(iso) {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  },
};

export function chipClassFor(token) {
  return "vs-chip vs-chip--" + String(token).toLowerCase().replace(/_/g, "-");
}

export function impactLabel(impact) {
  return ({ high: "High impact", medium: "Medium impact", low: "Low impact" })[impact] || impact;
}

export function statusLabel(status) {
  return ({
    strong: "Strong",
    good: "Good",
    watch: "Watch",
    "needs-attention": "Needs attention",
    review: "Review",
    high: "High",
    info: "Info",
    blocked: "Blocked",
    done: "Done",
    active: "Active",
    ready: "Ready",
    monitoring: "Monitoring",
    optional: "Optional",
    enabled: "Enabled",
  })[status] || status;
}

export function priorityLabel(priority) {
  return ({
    high: "High priority",
    medium: "Medium priority",
    low: "Low priority",
    "keep-open": "Keep open",
  })[priority] || priority;
}
