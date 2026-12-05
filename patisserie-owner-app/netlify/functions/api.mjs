import { getStore } from "@netlify/blobs";

const SEED_CAKES = [
  {
    name: "Black Forest Gateau",
    category: "Cakes",
    selling_price: 950,
    cost_price: 410,
    stock_qty: 6,
    is_available: true,
    description: "Layered dark chocolate sponge, cherry compote, whipped vanilla chantilly.",
    image_url: "/static/img/cakes/black-forest.svg",
  },
  {
    name: "Belgian Dark Truffle Pastry",
    category: "Pastries",
    selling_price: 220,
    cost_price: 75,
    stock_qty: 3,
    is_available: true,
    description: "Single-origin 70% dark chocolate ganache slice with cocoa nib crunch.",
    image_url: "/static/img/cakes/truffle-pastry.svg",
  },
  {
    name: "Red Velvet Cupcakes (4pc)",
    category: "Cupcakes",
    selling_price: 380,
    cost_price: 140,
    stock_qty: 9,
    is_available: true,
    description: "Velvety crimson cocoa cupcakes swirled with tangy cream cheese frosting.",
    image_url: "/static/img/cakes/red-velvet-cupcakes.svg",
  },
  {
    name: "Classic Vanilla Cheesecake",
    category: "Cakes",
    selling_price: 1150,
    cost_price: 495,
    stock_qty: 2,
    is_available: true,
    description: "Slow-baked Madagascar vanilla cheesecake on toasted butter biscuit crust.",
    image_url: "/static/img/cakes/vanilla-cheesecake.svg",
  },
  {
    name: "Salted Caramel Éclair",
    category: "Pastries",
    selling_price: 195,
    cost_price: 68,
    stock_qty: 11,
    is_available: true,
    description: "Crisp choux filled with browned butter caramel cream and sea salt glaze.",
    image_url: "/static/img/cakes/caramel-eclair.svg",
  },
  {
    name: "Mango Passionfruit Mousse",
    category: "Cakes",
    selling_price: 890,
    cost_price: 395,
    stock_qty: 4,
    is_available: true,
    description: "Silky Alphonso mango mousse layered over light almond sponge.",
    image_url: "/static/img/cakes/mango-mousse.svg",
  },
  {
    name: "Custom Celebration Cake (1kg)",
    category: "Custom",
    selling_price: 1650,
    cost_price: 1290,
    stock_qty: 2,
    is_available: true,
    description: "Bespoke fondant & floral piping cake made to order for birthdays & weddings.",
    image_url: "/static/img/cakes/custom-celebration.svg",
  },
  {
    name: "Roasted Almond Croissant Tart",
    category: "Pastries",
    selling_price: 260,
    cost_price: 135,
    stock_qty: 7,
    is_available: true,
    description: "Flaky laminated tartlet baked with frangipane and toasted almond flakes.",
    image_url: "/static/img/cakes/almond-tart.svg",
  },
];

const DEFAULT_SETTINGS = {
  shop_name: "Crumb & Cream",
  currency: "₹",
  low_stock_threshold: "4",
  daily_target_revenue: "8500",
  language: "en",
  theme: "light",
};

function buildSeedState() {
  const now = new Date();
  const base = Date.now() - 32 * 86400_000;
  const cakes = SEED_CAKES.map((c, idx) => ({
    id: crypto.randomUUID(),
    ...c,
    created_at: new Date(base + idx * 7200_000).toISOString(),
  }));

  const byName = Object.fromEntries(cakes.map((c) => [c.name, c]));
  const sales = [];

  const add = (daysAgo, hour, minute, name, quantity) => {
    const cake = byName[name];
    if (!cake) return;
    const d = new Date(now);
    d.setDate(d.getDate() - daysAgo);
    d.setHours(hour, minute, 0, 0);
    if (daysAgo === 0 && d > now) {
      d.setTime(now.getTime() - Math.max(5, (23 - hour) * 3) * 60_000);
    }
    sales.push({
      id: crypto.randomUUID(),
      cake_id: cake.id,
      quantity,
      unit_price: cake.selling_price,
      unit_cost: cake.cost_price,
      sold_at: d.toISOString(),
    });
  };

  add(0, 9, 25, "Salted Caramel Éclair", 3);
  add(0, 10, 40, "Belgian Dark Truffle Pastry", 4);
  add(0, 12, 15, "Red Velvet Cupcakes (4pc)", 2);
  add(0, 14, 10, "Black Forest Gateau", 1);
  add(0, 16, 20, "Belgian Dark Truffle Pastry", 3);
  add(0, 17, 35, "Mango Passionfruit Mousse", 1);
  add(0, 18, 15, "Salted Caramel Éclair", 4);
  add(0, 18, 50, "Classic Vanilla Cheesecake", 1);
  add(0, 19, 20, "Belgian Dark Truffle Pastry", 2);
  add(0, 20, 5, "Red Velvet Cupcakes (4pc)", 2);

  const weeklyPattern = [
    [1, [[10, 15, "Belgian Dark Truffle Pastry", 5], [13, 30, "Black Forest Gateau", 2], [17, 45, "Salted Caramel Éclair", 4], [19, 10, "Red Velvet Cupcakes (4pc)", 3]]],
    [2, [[9, 45, "Salted Caramel Éclair", 3], [15, 20, "Classic Vanilla Cheesecake", 1], [18, 30, "Belgian Dark Truffle Pastry", 4], [20, 0, "Custom Celebration Cake (1kg)", 1]]],
    [3, [[11, 10, "Red Velvet Cupcakes (4pc)", 2], [17, 15, "Mango Passionfruit Mousse", 2], [18, 55, "Belgian Dark Truffle Pastry", 5], [19, 40, "Salted Caramel Éclair", 3]]],
    [4, [[10, 30, "Roasted Almond Croissant Tart", 1], [14, 45, "Black Forest Gateau", 1], [18, 20, "Salted Caramel Éclair", 5], [19, 50, "Belgian Dark Truffle Pastry", 3]]],
    [5, [[9, 50, "Belgian Dark Truffle Pastry", 6], [12, 40, "Classic Vanilla Cheesecake", 2], [17, 30, "Red Velvet Cupcakes (4pc)", 4], [19, 15, "Black Forest Gateau", 2]]],
    [6, [[10, 20, "Salted Caramel Éclair", 4], [16, 10, "Mango Passionfruit Mousse", 1], [18, 40, "Belgian Dark Truffle Pastry", 4], [20, 10, "Classic Vanilla Cheesecake", 1]]],
  ];
  for (const [daysAgo, entries] of weeklyPattern) {
    for (const [h, m, name, qty] of entries) add(daysAgo, h, m, name, qty);
  }

  const rotation = [
    "Belgian Dark Truffle Pastry",
    "Salted Caramel Éclair",
    "Black Forest Gateau",
    "Red Velvet Cupcakes (4pc)",
    "Classic Vanilla Cheesecake",
    "Mango Passionfruit Mousse",
    "Custom Celebration Cake (1kg)",
  ];
  for (let daysAgo = 7; daysAgo < 30; daysAgo += 1) {
    const c1 = rotation[daysAgo % rotation.length];
    const c2 = rotation[(daysAgo + 2) % rotation.length];
    const c3 = rotation[(daysAgo + 4) % rotation.length];
    add(daysAgo, 10 + (daysAgo % 3), 20, c1, c1.includes("Pastry") || c1.includes("Éclair") ? 4 : 1);
    add(daysAgo, 17 + (daysAgo % 2), 35, c2, c2.includes("Cupcakes") || c2.includes("Éclair") ? 3 : 1);
    if (daysAgo % 2 === 0) add(daysAgo, 19, 15, c3, c3.includes("Pastry") ? 2 : 1);
  }

  return { cakes, sales, settings: { ...DEFAULT_SETTINGS } };
}

function getSupabaseConfig() {
  const url = (Netlify.env.get("SUPABASE_URL") || "").trim().replace(/\/$/, "");
  const key = (Netlify.env.get("SUPABASE_SERVICE_ROLE_KEY") || Netlify.env.get("SUPABASE_ANON_KEY") || "").trim();
  const bucket = (Netlify.env.get("SUPABASE_STORAGE_BUCKET") || "cakes-images").trim() || "cakes-images";
  return { url, key, bucket, enabled: Boolean(url && key) };
}

async function sbFetch(cfg, path, opts = {}) {
  const res = await fetch(`${cfg.url}${path}`, {
    ...opts,
    headers: {
      apikey: cfg.key,
      Authorization: `Bearer ${cfg.key}`,
      Accept: "application/json",
      ...(opts.body && !(opts.body instanceof ArrayBuffer || opts.body instanceof Uint8Array) ? { "Content-Type": "application/json" } : {}),
      ...(opts.headers || {}),
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Supabase error (${res.status}): ${text.slice(0, 180)}`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

async function loadState() {
  const sb = getSupabaseConfig();
  if (sb.enabled) {
    let cakes = await sbFetch(sb, "/rest/v1/cakes?select=*&order=created_at.desc,name.asc");
    if (!cakes || cakes.length === 0) {
      const seed = buildSeedState();
      await sbFetch(sb, "/rest/v1/cakes", { method: "POST", body: JSON.stringify(seed.cakes), headers: { Prefer: "return=representation" } });
      await sbFetch(sb, "/rest/v1/sales", { method: "POST", body: JSON.stringify(seed.sales), headers: { Prefer: "return=representation" } });
      cakes = seed.cakes;
    }
    const sales = (await sbFetch(sb, "/rest/v1/sales?select=*&order=sold_at.desc")) || [];
    const settingsRows = (await sbFetch(sb, "/rest/v1/shop_settings?select=*")) || [];
    const settings = { ...DEFAULT_SETTINGS };
    for (const r of settingsRows) settings[r.key] = r.value;
    return {
      mode: "supabase",
      sb,
      data: {
        cakes: cakes.map((c) => ({ ...c, selling_price: Number(c.selling_price), cost_price: Number(c.cost_price), stock_qty: Number(c.stock_qty) })),
        sales: sales.map((s) => ({ ...s, quantity: Number(s.quantity), unit_price: Number(s.unit_price), unit_cost: Number(s.unit_cost) })),
        settings,
      },
    };
  }

  const store = getStore("patisserie-db");
  let data = await store.get("ledger", { type: "json" });
  if (!data || !Array.isArray(data.cakes)) {
    data = buildSeedState();
    await store.setJSON("ledger", data);
  }
  return { mode: "netlify_blobs", store, data };
}

function dayKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function computeDashboard(cakes, sales, settings, period = "daily") {
  const now = new Date();
  const todayStr = dayKey(now);
  const threshold = Math.max(1, parseInt(settings.low_stock_threshold || "4", 10) || 4);
  const cakeMap = new Map(cakes.map((c) => [c.id, c]));

  const enriched = sales
    .map((s) => {
      const dt = new Date(s.sold_at);
      const cake = cakeMap.get(s.cake_id);
      const revenue = Math.round(s.quantity * s.unit_price * 100) / 100;
      const cost = Math.round(s.quantity * s.unit_cost * 100) / 100;
      const profit = Math.round((revenue - cost) * 100) / 100;
      return {
        ...s,
        _dt: dt,
        _day: dayKey(dt),
        cake_name: cake ? cake.name : "Removed Item",
        cake_category: cake ? cake.category : "Other",
        cake_image_url: cake ? cake.image_url : "",
        revenue,
        cost,
        profit,
      };
    })
    .sort((a, b) => b._dt - a._dt);

  const summarize = (subset) => {
    const rev = Math.round(subset.reduce((a, x) => a + x.revenue, 0) * 100) / 100;
    const cost = Math.round(subset.reduce((a, x) => a + x.cost, 0) * 100) / 100;
    const profit = Math.round((rev - cost) * 100) / 100;
    const units = subset.reduce((a, x) => a + x.quantity, 0);
    const margin = rev > 0 ? Math.round((profit / rev) * 1000) / 10 : 0;

    const byCake = new Map();
    for (const x of subset) {
      if (!byCake.has(x.cake_id)) {
        const cObj = cakeMap.get(x.cake_id) || {};
        byCake.set(x.cake_id, {
          cake_id: x.cake_id,
          name: x.cake_name,
          category: x.cake_category,
          image_url: x.cake_image_url,
          units_sold: 0,
          revenue: 0,
          cost: 0,
          profit: 0,
          stock_qty: cObj.stock_qty ?? 0,
        });
      }
      const row = byCake.get(x.cake_id);
      row.units_sold += x.quantity;
      row.revenue = Math.round((row.revenue + x.revenue) * 100) / 100;
      row.cost = Math.round((row.cost + x.cost) * 100) / 100;
      row.profit = Math.round((row.profit + x.profit) * 100) / 100;
    }

    const comparison = Array.from(byCake.values()).sort((a, b) => b.revenue - a.revenue || b.units_sold - a.units_sold);
    for (const row of comparison) {
      row.margin_pct = row.revenue > 0 ? Math.round((row.profit / row.revenue) * 1000) / 10 : 0;
    }

    const topSelling = comparison.reduce((best, r) => (!best || r.units_sold > best.units_sold ? r : best), null);
    const highestProfit = comparison.reduce((best, r) => (!best || r.profit > best.profit ? r : best), null);
    return { revenue: rev, cost, net_profit: profit, margin_pct: margin, units_sold: units, order_count: subset.length, top_selling_cake: topSelling, highest_profit_cake: highestProfit, cake_comparison: comparison };
  };

  const d7 = new Date(now);
  d7.setDate(d7.getDate() - 6);
  d7.setHours(0, 0, 0, 0);
  const d30 = new Date(now);
  d30.setDate(d30.getDate() - 29);
  d30.setHours(0, 0, 0, 0);

  const todaySales = enriched.filter((x) => x._day === todayStr);
  const weekSales = enriched.filter((x) => x._dt >= d7);
  const monthSales = enriched.filter((x) => x._dt >= d30);
  const todayStats = summarize(todaySales);

  const resolvedPeriod = period === "weekly" || period === "monthly" ? period : "daily";
  const periodSales = resolvedPeriod === "weekly" ? weekSales : resolvedPeriod === "monthly" ? monthSales : todaySales;
  const periodStats = summarize(periodSales);

  const trend = [];
  if (resolvedPeriod === "daily") {
    for (let h = 8; h < 22; h += 1) {
      const bucket = todaySales.filter((x) => x._dt.getHours() === h);
      const ap = h < 12 ? "AM" : "PM";
      const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
      trend.push({
        label: `${h12}${ap}`,
        date_key: `${String(h).padStart(2, "0")}:00`,
        revenue: Math.round(bucket.reduce((a, x) => a + x.revenue, 0) * 100) / 100,
        cost: Math.round(bucket.reduce((a, x) => a + x.cost, 0) * 100) / 100,
        profit: Math.round(bucket.reduce((a, x) => a + x.profit, 0) * 100) / 100,
        units: bucket.reduce((a, x) => a + x.quantity, 0),
      });
    }
  } else {
    const days = resolvedPeriod === "weekly" ? 7 : 30;
    for (let offset = days - 1; offset >= 0; offset -= 1) {
      const d = new Date(now);
      d.setDate(d.getDate() - offset);
      const dk = dayKey(d);
      const bucket = enriched.filter((x) => x._day === dk);
      const label = resolvedPeriod === "weekly"
        ? (offset === 0 ? "Today" : d.toLocaleDateString("en-US", { weekday: "short" }))
        : d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
      trend.push({
        label,
        date_key: dk,
        revenue: Math.round(bucket.reduce((a, x) => a + x.revenue, 0) * 100) / 100,
        cost: Math.round(bucket.reduce((a, x) => a + x.cost, 0) * 100) / 100,
        profit: Math.round(bucket.reduce((a, x) => a + x.profit, 0) * 100) / 100,
        units: bucket.reduce((a, x) => a + x.quantity, 0),
      });
    }
  }

  const hourSource = periodSales.length ? periodSales : weekSales;
  const hourMap = new Map();
  for (let h = 8; h < 22; h += 1) hourMap.set(h, { revenue: 0, profit: 0, units: 0, orders: 0 });
  for (const x of hourSource) {
    const h = x._dt.getHours();
    if (hourMap.has(h)) {
      const b = hourMap.get(h);
      b.revenue += x.revenue;
      b.profit += x.profit;
      b.units += x.quantity;
      b.orders += 1;
    }
  }
  const maxUnits = Math.max(0, ...Array.from(hourMap.values()).map((v) => v.units));
  const peakHours = Array.from(hourMap.entries()).map(([h, b]) => {
    const ap = h < 12 ? "a" : "p";
    const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
    return {
      hour: h,
      label: `${h12}${ap}`,
      revenue: Math.round(b.revenue * 100) / 100,
      profit: Math.round(b.profit * 100) / 100,
      units: b.units,
      orders: b.orders,
      is_peak: maxUnits > 0 && b.units >= maxUnits * 0.78,
    };
  });

  const lowStockCakes = cakes.filter((c) => c.is_available && c.stock_qty <= threshold).sort((a, b) => a.stock_qty - b.stock_qty);
  const recommendations = [];
  if (lowStockCakes.length) {
    const out = lowStockCakes.filter((c) => c.stock_qty === 0);
    if (out.length) {
      const names = out.slice(0, 2).map((c) => c.name).join(", ");
      recommendations.push({
        type: "stock_alert",
        severity: "urgent",
        title: `Out of stock: ${names}`,
        detail: "Queue a fresh batch immediately or pause menu visibility until baked.",
        cake_id: out[0].id,
        meta: { out_of_stock: true, names },
      });
    } else {
      const topLow = lowStockCakes[0];
      recommendations.push({
        type: "stock_alert",
        severity: "warning",
        title: `Low tray alert: ${topLow.name} (${topLow.stock_qty} left)`,
        detail: `Below your ${threshold}-unit threshold. Prep a fresh batch soon.`,
        cake_id: topLow.id,
        meta: { out_of_stock: false, name: topLow.name, stock_qty: topLow.stock_qty, threshold },
      });
    }
  }

  const weekStats = summarize(weekSales);
  const weekUnits = new Map(weekStats.cake_comparison.map((r) => [r.cake_id, r.units_sold]));
  const winners = cakes
    .filter((c) => c.is_available && c.selling_price > 0)
    .map((c) => {
      const m = ((c.selling_price - c.cost_price) / c.selling_price) * 100;
      const sold7 = weekUnits.get(c.id) || 0;
      return { c, m: Math.round(m * 10) / 10, sold7, score: sold7 * m };
    })
    .filter((x) => x.m >= 50 && x.sold7 >= 3)
    .sort((a, b) => b.score - a.score);

  if (winners.length) {
    const w = winners[0];
    recommendations.push({
      type: "bake_more",
      severity: "positive",
      title: `Bake more ${w.c.name}`,
      detail: `Strong ${w.m}% margin with ${w.sold7} sold this week—prioritize extra prep before rush hour.`,
      cake_id: w.c.id,
      meta: { name: w.c.name, margin_pct: w.m, sold_7d: w.sold7 },
    });
  }

  const thin = cakes
    .filter((c) => c.selling_price > 0 && ((c.selling_price - c.cost_price) / c.selling_price) * 100 < 30)
    .sort((a, b) => ((a.selling_price - a.cost_price) / a.selling_price) - ((b.selling_price - b.cost_price) / b.selling_price));
  if (thin.length) {
    const item = thin[0];
    const m = Math.round(((item.selling_price - item.cost_price) / item.selling_price) * 1000) / 10;
    recommendations.push({
      type: "margin_alert",
      severity: "warning",
      title: `Thin margin on ${item.name} (${m}%)`,
      detail: "Ingredient cost eats most of the price. Consider adjusting price or trimming portion cost.",
      cake_id: item.id,
      meta: { name: item.name, margin_pct: m },
    });
  }

  const slow = cakes
    .filter((c) => c.is_available && (weekUnits.get(c.id) || 0) <= 2)
    .sort((a, b) => (weekUnits.get(a.id) || 0) - (weekUnits.get(b.id) || 0));
  if (slow.length) {
    const item = slow[0];
    const sold7 = weekUnits.get(item.id) || 0;
    recommendations.push({
      type: "slow_mover",
      severity: "info",
      title: `Slow mover: ${item.name} (${sold7} sold / 7d)`,
      detail: "Try pairing with coffee as an afternoon combo or bake smaller batches to cut waste.",
      cake_id: item.id,
      meta: { name: item.name, sold_7d: sold7 },
    });
  }

  const bestHour = peakHours.reduce((b, c) => (!b || c.units > b.units ? c : b), null);
  if (bestHour && bestHour.units > 0) {
    const fmtHr = (hr) => `${hr === 0 ? 12 : hr > 12 ? hr - 12 : hr}:00 ${hr < 12 ? "AM" : "PM"}`;
    const start = fmtHr(bestHour.hour);
    const end = fmtHr((bestHour.hour + 1) % 24);
    recommendations.push({
      type: "peak_hours",
      severity: "info",
      title: `Peak rush: ${start} – ${end}`,
      detail: `${bestHour.units} units moved in your busiest hour. Have fresh counter trays ready 30 mins early.`,
      meta: { start, end, units: bestHour.units },
    });
  }

  return {
    period: resolvedPeriod,
    today_summary: { ...todayStats, low_stock_cakes: lowStockCakes },
    recommendations,
    analytics: {
      summary: periodStats,
      trend,
      peak_hours: peakHours,
      cake_comparison: periodStats.cake_comparison,
      sales: periodSales.map(({ _dt, _day, ...rest }) => rest),
    },
  };
}

export default async (req) => {
  try {
    const url = new URL(req.url);
    let path = url.pathname;
    path = path.replace(/^\/\.netlify\/functions\/api/, "").replace(/^\/api/, "");
    if (!path.startsWith("/")) path = `/${path}`;

    // Serve uploaded blob images
    if (path.startsWith("/storage/") && req.method === "GET") {
      const key = path.replace(/^\/storage\//, "");
      const imgStore = getStore("patisserie-images");
      const entry = await imgStore.getWithMetadata(key, { type: "arrayBuffer" });
      if (!entry) return new Response("Not found", { status: 404 });
      return new Response(entry.data, {
        headers: { "Content-Type": entry.metadata?.contentType || "image/png", "Cache-Control": "public, max-age=31536000" },
      });
    }

    const ctx = await loadState();
    const health = {
      ok: true,
      provider: ctx.mode === "supabase" ? "supabase" : "netlify_blobs",
      configured: true,
      storage: ctx.mode === "supabase" ? "supabase_storage" : "netlify_blobs",
      database: ctx.mode === "supabase" ? ctx.sb.url : "Netlify Blobs",
    };

    if (path === "/health" && req.method === "GET") {
      return Response.json(health);
    }

    if (path === "/bootstrap" && req.method === "GET") {
      const period = url.searchParams.get("period") || "daily";
      return Response.json({
        health,
        cakes: ctx.data.cakes,
        settings: ctx.data.settings,
        dashboard: computeDashboard(ctx.data.cakes, ctx.data.sales, ctx.data.settings, period),
      });
    }

    if (path === "/dashboard" && req.method === "GET") {
      const period = url.searchParams.get("period") || "daily";
      return Response.json(computeDashboard(ctx.data.cakes, ctx.data.sales, ctx.data.settings, period));
    }

    if (path === "/cakes" && req.method === "GET") {
      return Response.json({ cakes: ctx.data.cakes });
    }

    if (path === "/cakes" && req.method === "POST") {
      const body = await req.json();
      const name = String(body.name || "").trim();
      const selling_price = Number(body.selling_price);
      const cost_price = Number(body.cost_price);
      const stock_qty = parseInt(body.stock_qty ?? 0, 10);
      if (!name) return Response.json({ error: "Cake name is required.", code: "VALIDATION_ERROR" }, { status: 400 });
      if (!Number.isFinite(selling_price) || selling_price <= 0) return Response.json({ error: "Selling price must be greater than 0.", code: "VALIDATION_ERROR" }, { status: 400 });
      if (!Number.isFinite(cost_price) || cost_price < 0) return Response.json({ error: "Cost price cannot be negative.", code: "VALIDATION_ERROR" }, { status: 400 });

      const cake = {
        id: crypto.randomUUID(),
        name,
        category: String(body.category || "Cakes").trim() || "Cakes",
        selling_price: Math.round(selling_price * 100) / 100,
        cost_price: Math.round(cost_price * 100) / 100,
        stock_qty: Math.max(0, Number.isInteger(stock_qty) ? stock_qty : 0),
        is_available: body.is_available !== false,
        description: String(body.description || "").trim(),
        image_url: String(body.image_url || "").trim(),
        created_at: new Date().toISOString(),
      };

      if (ctx.mode === "supabase") {
        await sbFetch(ctx.sb, "/rest/v1/cakes", { method: "POST", body: JSON.stringify(cake) });
      } else {
        ctx.data.cakes.unshift(cake);
        await ctx.store.setJSON("ledger", ctx.data);
      }
      return Response.json({ cake }, { status: 201 });
    }

    if (path.startsWith("/cakes/") && (req.method === "PATCH" || req.method === "PUT")) {
      const id = decodeURIComponent(path.replace(/^\/cakes\//, ""));
      const body = await req.json();
      const idx = ctx.data.cakes.findIndex((c) => c.id === id);
      if (idx === -1) return Response.json({ error: "Cake item not found." }, { status: 404 });

      const merged = { ...ctx.data.cakes[idx] };
      if ("name" in body) merged.name = String(body.name || "").trim();
      if ("category" in body) merged.category = String(body.category || "Cakes").trim();
      if ("selling_price" in body) merged.selling_price = Math.round(Number(body.selling_price) * 100) / 100;
      if ("cost_price" in body) merged.cost_price = Math.round(Number(body.cost_price) * 100) / 100;
      if ("stock_qty" in body) merged.stock_qty = Math.max(0, parseInt(body.stock_qty, 10) || 0);
      if ("is_available" in body) merged.is_available = Boolean(body.is_available);
      if ("description" in body) merged.description = String(body.description || "").trim();
      if ("image_url" in body) merged.image_url = String(body.image_url || "").trim();

      if (ctx.mode === "supabase") {
        await sbFetch(ctx.sb, `/rest/v1/cakes?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(merged) });
      } else {
        ctx.data.cakes[idx] = merged;
        await ctx.store.setJSON("ledger", ctx.data);
      }
      return Response.json({ cake: merged });
    }

    if (path.startsWith("/cakes/") && req.method === "DELETE") {
      const id = decodeURIComponent(path.replace(/^\/cakes\//, ""));
      if (ctx.mode === "supabase") {
        await sbFetch(ctx.sb, `/rest/v1/cakes?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
      } else {
        ctx.data.cakes = ctx.data.cakes.filter((c) => c.id !== id);
        ctx.data.sales = ctx.data.sales.filter((s) => s.cake_id !== id);
        await ctx.store.setJSON("ledger", ctx.data);
      }
      return Response.json({ deleted: true, id });
    }

    if (path === "/sales" && req.method === "POST") {
      const body = await req.json();
      const cake_id = String(body.cake_id || "").trim();
      const quantity = parseInt(body.quantity ?? 1, 10);
      const cakeIdx = ctx.data.cakes.findIndex((c) => c.id === cake_id);
      if (cakeIdx === -1) return Response.json({ error: "Cake item not found." }, { status: 404 });
      if (!Number.isInteger(quantity) || quantity < 1) return Response.json({ error: "Quantity must be >= 1." }, { status: 400 });

      const cake = ctx.data.cakes[cakeIdx];
      const unit_price = body.unit_price !== undefined && body.unit_price !== "" ? Number(body.unit_price) : cake.selling_price;
      const sale = {
        id: crypto.randomUUID(),
        cake_id,
        quantity,
        unit_price: Math.round(unit_price * 100) / 100,
        unit_cost: cake.cost_price,
        sold_at: body.sold_at ? new Date(body.sold_at).toISOString() : new Date().toISOString(),
      };
      const newStock = Math.max(0, cake.stock_qty - quantity);

      if (ctx.mode === "supabase") {
        await sbFetch(ctx.sb, "/rest/v1/sales", { method: "POST", body: JSON.stringify(sale) });
        await sbFetch(ctx.sb, `/rest/v1/cakes?id=eq.${encodeURIComponent(cake_id)}`, { method: "PATCH", body: JSON.stringify({ stock_qty: newStock }) });
      } else {
        ctx.data.sales.unshift(sale);
        ctx.data.cakes[cakeIdx].stock_qty = newStock;
        await ctx.store.setJSON("ledger", ctx.data);
      }
      return Response.json({ sale }, { status: 201 });
    }

    if (path.startsWith("/sales/") && req.method === "DELETE") {
      const id = decodeURIComponent(path.replace(/^\/sales\//, ""));
      const sIdx = ctx.data.sales.findIndex((s) => s.id === id);
      if (sIdx === -1) return Response.json({ error: "Sale not found." }, { status: 404 });
      const sale = ctx.data.sales[sIdx];
      const cIdx = ctx.data.cakes.findIndex((c) => c.id === sale.cake_id);

      if (ctx.mode === "supabase") {
        await sbFetch(ctx.sb, `/rest/v1/sales?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
        if (cIdx !== -1) {
          await sbFetch(ctx.sb, `/rest/v1/cakes?id=eq.${encodeURIComponent(sale.cake_id)}`, {
            method: "PATCH",
            body: JSON.stringify({ stock_qty: ctx.data.cakes[cIdx].stock_qty + sale.quantity }),
          });
        }
      } else {
        ctx.data.sales.splice(sIdx, 1);
        if (cIdx !== -1) ctx.data.cakes[cIdx].stock_qty += sale.quantity;
        await ctx.store.setJSON("ledger", ctx.data);
      }
      return Response.json({ deleted: true, id });
    }

    if (path === "/upload-image" && req.method === "POST") {
      const form = await req.formData();
      const file = form.get("file");
      if (!file || typeof file === "string") {
        return Response.json({ error: "Please choose an image file." }, { status: 400 });
      }
      const bytes = await file.arrayBuffer();
      const ext = (file.name.split(".").pop() || "png").toLowerCase();
      const key = `${crypto.randomUUID()}.${ext}`;
      if (ctx.mode === "supabase") {
        const upRes = await fetch(`${ctx.sb.url}/storage/v1/object/${ctx.sb.bucket}/cakes/${key}`, {
          method: "POST",
          headers: { apikey: ctx.sb.key, Authorization: `Bearer ${ctx.sb.key}`, "Content-Type": file.type || "image/png", "x-upsert": "true" },
          body: bytes,
        });
        if (!upRes.ok) throw new Error("Supabase Storage upload failed.");
        return Response.json({ image_url: `${ctx.sb.url}/storage/v1/object/public/${ctx.sb.bucket}/cakes/${key}` });
      }
      const imgStore = getStore("patisserie-images");
      await imgStore.set(key, bytes, { metadata: { contentType: file.type || "image/png" } });
      return Response.json({ image_url: `/storage/cakes/${key}` });
    }

    if (path === "/settings" && req.method === "PATCH") {
      const body = await req.json();
      const allowed = ["shop_name", "currency", "low_stock_threshold", "daily_target_revenue", "language", "theme"];
      const updated = { ...ctx.data.settings };
      const rows = [];
      for (const k of allowed) {
        if (k in body) {
          updated[k] = String(body[k]).trim();
          rows.push({ key: k, value: updated[k] });
        }
      }
      if (ctx.mode === "supabase" && rows.length) {
        await sbFetch(ctx.sb, "/rest/v1/shop_settings", { method: "POST", body: JSON.stringify(rows), headers: { Prefer: "resolution=merge-duplicates" } });
      } else {
        ctx.data.settings = updated;
        await ctx.store.setJSON("ledger", ctx.data);
      }
      return Response.json({ settings: updated });
    }

    if (path === "/seed/reset" && req.method === "POST") {
      const seed = buildSeedState();
      if (ctx.mode === "supabase") {
        await sbFetch(ctx.sb, "/rest/v1/sales?id=not.is.null", { method: "DELETE" });
        await sbFetch(ctx.sb, "/rest/v1/cakes?id=not.is.null", { method: "DELETE" });
        await sbFetch(ctx.sb, "/rest/v1/cakes", { method: "POST", body: JSON.stringify(seed.cakes) });
        await sbFetch(ctx.sb, "/rest/v1/sales", { method: "POST", body: JSON.stringify(seed.sales) });
      } else {
        seed.settings = ctx.data.settings;
        await ctx.store.setJSON("ledger", seed);
      }
      return Response.json({ reset: true });
    }

    return Response.json({ error: "Endpoint not found" }, { status: 404 });
  } catch (err) {
    return Response.json({ error: err.message || "Server error", code: "DB_UNAVAILABLE" }, { status: 503 });
  }
};
