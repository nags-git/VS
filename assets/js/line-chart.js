/* Hand-rolled SVG line chart for 12-month score history.
   Public API: paintLineChart(svgEl, points, opts) */

export function paintLineChart(svg, points, opts = {}) {
  if (!svg || !points || points.length < 2) return;

  const w = opts.width || 720;
  const h = opts.height || 280;
  const padL = 56;
  const padR = 24;
  const padT = 24;
  const padB = 48;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("role", "img");
  svg.classList.add("vs-chart");

  const values = points.map((p) => p.value);
  const yMin = opts.yMin != null ? opts.yMin : Math.min(...values) - 12;
  const yMax = opts.yMax != null ? opts.yMax : Math.max(...values) + 12;

  const xFor = (i) => padL + (i / (points.length - 1)) * innerW;
  const yFor = (v) => padT + innerH - ((v - yMin) / (yMax - yMin)) * innerH;

  let path = `M ${xFor(0)} ${yFor(values[0])}`;
  for (let i = 1; i < points.length; i++) {
    path += ` L ${xFor(i)} ${yFor(values[i])}`;
  }
  let area =
    path +
    ` L ${xFor(points.length - 1)} ${padT + innerH}` +
    ` L ${xFor(0)} ${padT + innerH} Z`;

  const yTicks = opts.yTicks || [yMin, Math.round((yMin + yMax) / 2), yMax];

  // Title + desc for screen readers
  const first = values[0];
  const last = values[values.length - 1];
  const change = last - first;
  const changeText =
    change > 0
      ? `up ${change} points`
      : change < 0
      ? `down ${-change} points`
      : "flat";
  const summary = `${opts.label || "Score history"}: from ${first} to ${last}, ${changeText} over ${points.length} months.`;
  svg.setAttribute("aria-labelledby", "vs-chart-title vs-chart-desc");
  // Hit zones: invisible vertical bands for hover/focus per data point.
  const bandW = innerW / Math.max(1, points.length - 1);
  const hitZones = points
    .map((p, i) => {
      const cx = xFor(i);
      const x = Math.max(padL, cx - bandW / 2);
      const wEff = Math.min(bandW, padL + innerW - x);
      return `<rect class="vs-chart__hit" data-i="${i}" data-month="${p.month}" data-value="${p.value}" x="${x}" y="${padT}" width="${wEff}" height="${innerH}" fill="transparent" pointer-events="all" tabindex="0" role="img" aria-label="${p.month}: ${p.value}"/>`;
    })
    .join("");

  svg.innerHTML = `
    <title id="vs-chart-title">${opts.label || "Score history"}</title>
    <desc id="vs-chart-desc">${summary}</desc>
    ${yTicks
      .map(
        (t) =>
          `<line class="vs-chart__grid" x1="${padL}" x2="${
            w - padR
          }" y1="${yFor(t)}" y2="${yFor(t)}"/>` +
          `<text class="vs-chart__label" x="${padL - 12}" y="${
            yFor(t) + 4
          }" text-anchor="end">${t}</text>`
      )
      .join("")}
    ${points
      .map(
        (p, i) =>
          `<text class="vs-chart__label" x="${xFor(i)}" y="${
            h - padB + 24
          }" text-anchor="middle">${p.month}</text>`
      )
      .join("")}
    <path class="vs-chart__area" d="${area}"/>
    <path class="vs-chart__line" d="${path}"/>
    ${points
      .map(
        (p, i) =>
          `<circle class="vs-chart__dot${
            i === points.length - 1 ? " vs-chart__dot--last" : ""
          }" cx="${xFor(i)}" cy="${yFor(p.value)}" r="${
            i === points.length - 1 ? 5 : 3.5
          }" data-i="${i}"/>`
      )
      .join("")}
    ${hitZones}
  `;

  // Animate stroke draw-in
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    const line = svg.querySelector(".vs-chart__line");
    const len = line.getTotalLength();
    line.style.setProperty("--dash", len);
    line.style.setProperty("--offset", len);
    requestAnimationFrame(() => {
      line.animate(
        [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        { duration: 1400, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "forwards" }
      );
    });
  }

  // Tooltip on hover / focus. Tooltip is an HTML element appended to the SVG's
  // parent so it can sit above the chart with normal CSS layout.
  const wrap = svg.parentElement;
  if (wrap && getComputedStyle(wrap).position === "static") {
    wrap.style.position = "relative";
  }
  let tooltip = wrap && wrap.querySelector(".vs-chart__tooltip");
  if (wrap && !tooltip) {
    tooltip = document.createElement("div");
    tooltip.className = "vs-chart__tooltip";
    tooltip.setAttribute("role", "status");
    tooltip.setAttribute("aria-live", "polite");
    tooltip.hidden = true;
    wrap.appendChild(tooltip);
  }
  const valueFmt = typeof opts.valueFmt === "function" ? opts.valueFmt : (v) => v;
  const dots = svg.querySelectorAll(".vs-chart__dot");
  function showTooltip(i, p) {
    if (!tooltip) return;
    const dot = dots[i];
    const dotRect = dot.getBoundingClientRect();
    const wrapRect = wrap.getBoundingClientRect();
    const x = dotRect.left - wrapRect.left + dotRect.width / 2;
    const y = dotRect.top - wrapRect.top;
    tooltip.innerHTML = `<strong>${p.month}</strong><span>${valueFmt(p.value)}</span>`;
    tooltip.style.left = x + "px";
    tooltip.style.top = y + "px";
    tooltip.hidden = false;
    dots.forEach((d, di) => d.classList.toggle("vs-chart__dot--active", di === i));
  }
  function hideTooltip() {
    if (tooltip) tooltip.hidden = true;
    dots.forEach((d) => d.classList.remove("vs-chart__dot--active"));
  }
  svg.querySelectorAll(".vs-chart__hit").forEach((hit) => {
    const i = parseInt(hit.getAttribute("data-i"), 10);
    const p = points[i];
    hit.addEventListener("mouseenter", () => showTooltip(i, p));
    hit.addEventListener("mouseleave", hideTooltip);
    hit.addEventListener("focus", () => showTooltip(i, p));
    hit.addEventListener("blur", hideTooltip);
  });
}
