/* Score band rail (300–850). Animates fill width on first paint. */

export function paintScoreRail(el, value, min = 300, max = 850) {
  if (!el) return;
  const fill = el.querySelector(".vs-rail__fill");
  if (!fill) return;
  const pct = Math.max(0, Math.min(1, (value - min) / (max - min)));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    fill.style.width = (pct * 100).toFixed(2) + "%";
    return;
  }
  requestAnimationFrame(() => {
    fill.style.width = (pct * 100).toFixed(2) + "%";
  });
}
