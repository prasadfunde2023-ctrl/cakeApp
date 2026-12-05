/**
 * Crisp responsive SVG charts for mobile patisserie analytics.
 */
window.PatisserieCharts = (() => {
  function escapeHtml(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getColors() {
    const dark = document.body.classList.contains("dark-mode");
    return {
      grid: dark ? "#3a281f" : "#EFE3D7",
      axis: dark ? "#4a3428" : "#E6D5C6",
      label: dark ? "#bfa695" : "#8C6D5A",
      peakLabel: dark ? "#fff6ee" : "#3B2314",
      emptyBar: dark ? "#38271e" : "#EFE3D7",
      peakFill: dark ? "#f26378" : "#D94B64",
      barFill: dark ? "#d99b66" : "#C68B59",
    };
  }

  function renderTrendChart(container, trend, currency, emptyMsg = "No sales trend data in this period.") {
    if (!container) return;
    if (!trend || trend.length === 0) {
      container.innerHTML = `<div class="empty-state">${escapeHtml(emptyMsg)}</div>`;
      return;
    }

    const palette = getColors();
    const w = 330;
    const h = 152;
    const padL = 10;
    const padR = 10;
    const padT = 14;
    const padB = 24;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const maxVal = Math.max(
      10,
      ...trend.map((d) => Math.max(Number(d.revenue || 0), Number(d.profit || 0)))
    );

    const n = trend.length;
    const slotW = plotW / n;
    const barW = Math.max(3, Math.min(14, slotW * 0.42));

    let bars = "";
    let labels = "";
    const labelStep = n > 16 ? 5 : n > 10 ? 2 : 1;

    trend.forEach((pt, idx) => {
      const cx = padL + idx * slotW + slotW / 2;
      const revH = Math.max(0, (Number(pt.revenue || 0) / maxVal) * plotH);
      const profVal = Number(pt.profit || 0);
      const profH = Math.max(0, (Math.abs(profVal) / maxVal) * plotH);

      const revY = padT + plotH - revH;
      const profY = padT + plotH - profH;
      const tip = `${pt.label}: Rev ${currency}${Math.round(pt.revenue)}, Profit ${currency}${Math.round(profVal)}`;

      bars += `
        <g>
          <title>${escapeHtml(tip)}</title>
          <rect x="${(cx - barW - 0.8).toFixed(1)}" y="${revY.toFixed(1)}" width="${barW.toFixed(1)}" height="${revH.toFixed(1)}" rx="2.5" fill="${palette.barFill}" opacity="0.88" />
          <rect x="${(cx + 0.8).toFixed(1)}" y="${profY.toFixed(1)}" width="${barW.toFixed(1)}" height="${profH.toFixed(1)}" rx="2.5" fill="${profVal >= 0 ? "#E86A73" : "#BE123C"}" />
        </g>
      `;

      if (idx % labelStep === 0 || (idx === n - 1 && idx % labelStep >= Math.max(2, Math.floor(labelStep / 2)))) {
        labels += `<text x="${cx.toFixed(1)}" y="${h - 6}" text-anchor="middle" font-size="9" fill="${palette.label}">${escapeHtml(pt.label)}</text>`;
      }
    });

    const baseLineY = padT + plotH;
    const midLineY = padT + plotH * 0.5;

    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Profit and revenue trend chart">
        <line x1="${padL}" y1="${midLineY}" x2="${w - padR}" y2="${midLineY}" stroke="${palette.grid}" stroke-dasharray="3 3" />
        <line x1="${padL}" y1="${baseLineY}" x2="${w - padR}" y2="${baseLineY}" stroke="${palette.axis}" />
        ${bars}
        ${labels}
      </svg>
    `;
  }

  function renderCakeComparison(container, items, metric, currency, emptyMsg = "No cake sales logged for this period yet.", unitSuffix = "pcs") {
    if (!container) return;
    if (!items || items.length === 0) {
      container.innerHTML = `<div class="empty-state">${escapeHtml(emptyMsg)}</div>`;
      return;
    }

    const sorted = [...items].sort((a, b) => {
      if (metric === "units") return b.units_sold - a.units_sold;
      return b.revenue - a.revenue;
    }).slice(0, 7);

    const maxVal = Math.max(
      1,
      ...sorted.map((x) => (metric === "units" ? x.units_sold : x.revenue))
    );

    container.innerHTML = `
      <div class="comparison-bars">
        ${sorted.map((item) => {
          const val = metric === "units" ? item.units_sold : item.revenue;
          const pct = Math.max(4, Math.round((val / maxVal) * 100));
          const labelVal = metric === "units"
            ? `${item.units_sold} ${unitSuffix}`
            : `${currency}${Math.round(item.revenue).toLocaleString("en-IN")} (${currency}${Math.round(item.profit).toLocaleString("en-IN")})`;
          return `
            <div class="cmp-row">
              <div class="cmp-label-row">
                <span class="cmp-name">${escapeHtml(item.name)}</span>
                <span class="cmp-val">${escapeHtml(labelVal)}</span>
              </div>
              <div class="cmp-track">
                <div class="cmp-fill" style="width:${pct}%"></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderPeakHoursChart(container, peakHours, currency, emptyMsg = "No hourly sales recorded yet.") {
    if (!container) return;
    if (!peakHours || peakHours.length === 0) {
      container.innerHTML = `<div class="empty-state">${escapeHtml(emptyMsg)}</div>`;
      return;
    }

    const palette = getColors();
    const w = 330;
    const h = 138;
    const padL = 8;
    const padR = 8;
    const padT = 14;
    const padB = 22;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const maxUnits = Math.max(1, ...peakHours.map((b) => b.units));
    const slotW = plotW / peakHours.length;
    const barW = Math.max(8, slotW * 0.6);

    let bars = "";
    let labels = "";

    peakHours.forEach((b, idx) => {
      const x = padL + idx * slotW + (slotW - barW) / 2;
      const barH = b.units > 0 ? Math.max(4, (b.units / maxUnits) * plotH) : 2;
      const y = padT + plotH - barH;
      const fill = b.units === 0 ? palette.emptyBar : b.is_peak ? palette.peakFill : palette.barFill;
      const tip = `${b.label}: ${b.units} (${currency}${Math.round(b.revenue)})`;

      bars += `
        <g>
          <title>${escapeHtml(tip)}</title>
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="3.5" fill="${fill}" />
          ${b.is_peak && b.units > 0 ? `<text x="${(x + barW / 2).toFixed(1)}" y="${Math.max(10, y - 3).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${palette.peakFill}">${b.units}</text>` : ""}
        </g>
      `;

      if (idx % 2 === 0 || b.is_peak) {
        labels += `<text x="${(x + barW / 2).toFixed(1)}" y="${h - 5}" text-anchor="middle" font-size="8.5" fill="${b.is_peak ? palette.peakLabel : palette.label}" font-weight="${b.is_peak ? "700" : "400"}">${escapeHtml(b.label)}</text>`;
      }
    });

    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Peak rush hours chart">
        <line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="${palette.axis}" />
        ${bars}
        ${labels}
      </svg>
    `;
  }

  return {
    renderTrendChart,
    renderCakeComparison,
    renderPeakHoursChart,
  };
})();
