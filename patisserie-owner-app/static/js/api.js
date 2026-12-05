/**
 * API client for Crumb & Cream Patisserie Studio.
 * Uses the live backend (/api/* via Flask or Netlify Functions) and falls back
 * cleanly to browser-persisted demo mode only if hosted purely statically (e.g. Netlify Drop).
 */
window.PatisserieAPI = (() => {
  const STATIC_KEY = "crumb_cream_static_ledger_v1";
  let staticMode = false;

  function buildStaticSeed() {
    const now = new Date();
    const base = Date.now() - 32 * 86400_000;
    const items = [
      ["Black Forest Gateau", "Cakes", 950, 410, 6, "Layered dark chocolate sponge, cherry compote, whipped vanilla chantilly.", "/static/img/cakes/black-forest.svg"],
      ["Belgian Dark Truffle Pastry", "Pastries", 220, 75, 3, "Single-origin 70% dark chocolate ganache slice with cocoa nib crunch.", "/static/img/cakes/truffle-pastry.svg"],
      ["Red Velvet Cupcakes (4pc)", "Cupcakes", 380, 140, 9, "Velvety crimson cocoa cupcakes swirled with tangy cream cheese frosting.", "/static/img/cakes/red-velvet-cupcakes.svg"],
      ["Classic Vanilla Cheesecake", "Cakes", 1150, 495, 2, "Slow-baked Madagascar vanilla cheesecake on toasted butter biscuit crust.", "/static/img/cakes/vanilla-cheesecake.svg"],
      ["Salted Caramel Éclair", "Pastries", 195, 68, 11, "Crisp choux filled with browned butter caramel cream and sea salt glaze.", "/static/img/cakes/caramel-eclair.svg"],
      ["Mango Passionfruit Mousse", "Cakes", 890, 395, 4, "Silky Alphonso mango mousse layered over light almond sponge.", "/static/img/cakes/mango-mousse.svg"],
      ["Custom Celebration Cake (1kg)", "Custom", 1650, 1290, 2, "Bespoke fondant & floral piping cake made to order for birthdays & weddings.", "/static/img/cakes/custom-celebration.svg"],
      ["Roasted Almond Croissant Tart", "Pastries", 260, 135, 7, "Flaky laminated tartlet baked with frangipane and toasted almond flakes.", "/static/img/cakes/almond-tart.svg"],
    ];
    const cakes = items.map(([name, category, selling_price, cost_price, stock_qty, description, image_url], i) => ({
      id: (crypto.randomUUID && crypto.randomUUID()) || `cake-${i}-${Date.now()}`,
      name,
      category,
      selling_price,
      cost_price,
      stock_qty,
      is_available: true,
      description,
      image_url,
      created_at: new Date(base + i * 7200_000).toISOString(),
    }));
    const byName = Object.fromEntries(cakes.map((c) => [c.name, c]));
    const sales = [];
    const add = (daysAgo, hour, minute, name, quantity) => {
      const cake = byName[name];
      if (!cake) return;
      const d = new Date(now);
      d.setDate(d.getDate() - daysAgo);
      d.setHours(hour, minute, 0, 0);
      if (daysAgo === 0 && d > now) d.setTime(now.getTime() - Math.max(5, (23 - hour) * 3) * 60_000);
      sales.push({
        id: (crypto.randomUUID && crypto.randomUUID()) || `sale-${sales.length}-${Date.now()}`,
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
    for (let d = 1; d < 30; d += 1) {
      const c1 = cakes[d % cakes.length];
      const c2 = cakes[(d + 2) % cakes.length];
      add(d, 10 + (d % 3), 20, c1.name, c1.category === "Pastries" ? 4 : 1);
      add(d, 18 + (d % 2), 30, c2.name, c2.category === "Pastries" ? 3 : 1);
    }
    return {
      cakes,
      sales,
      settings: {
        shop_name: "Crumb & Cream",
        currency: "₹",
        low_stock_threshold: "4",
        daily_target_revenue: "8500",
        language: localStorage.getItem("patisserie_lang") || "en",
        theme: localStorage.getItem("patisserie_theme") || "light",
      },
    };
  }

  function loadStaticDb() {
    try {
      const raw = localStorage.getItem(STATIC_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const seeded = buildStaticSeed();
    localStorage.setItem(STATIC_KEY, JSON.stringify(seeded));
    return seeded;
  }

  function saveStaticDb(db) {
    localStorage.setItem(STATIC_KEY, JSON.stringify(db));
  }

  function computeStaticDashboard(db, period = "daily") {
    const now = new Date();
    const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const todayStr = dayKey(now);
    const threshold = Math.max(1, parseInt(db.settings.low_stock_threshold || "4", 10) || 4);
    const cakeMap = new Map(db.cakes.map((c) => [c.id, c]));
    const enriched = db.sales
      .map((s) => {
        const dt = new Date(s.sold_at);
        const c = cakeMap.get(s.cake_id);
        const revenue = s.quantity * s.unit_price;
        const cost = s.quantity * s.unit_cost;
        return {
          ...s,
          _dt: dt,
          _day: dayKey(dt),
          cake_name: c ? c.name : "Removed Item",
          cake_category: c ? c.category : "Other",
          cake_image_url: c ? c.image_url : "",
          revenue,
          cost,
          profit: revenue - cost,
        };
      })
      .sort((a, b) => b._dt - a._dt);

    const summarize = (subset) => {
      const rev = subset.reduce((a, x) => a + x.revenue, 0);
      const cost = subset.reduce((a, x) => a + x.cost, 0);
      const profit = rev - cost;
      const units = subset.reduce((a, x) => a + x.quantity, 0);
      const byCake = new Map();
      for (const x of subset) {
        if (!byCake.has(x.cake_id)) {
          byCake.set(x.cake_id, { cake_id: x.cake_id, name: x.cake_name, category: x.cake_category, image_url: x.cake_image_url, units_sold: 0, revenue: 0, cost: 0, profit: 0 });
        }
        const r = byCake.get(x.cake_id);
        r.units_sold += x.quantity;
        r.revenue += x.revenue;
        r.cost += x.cost;
        r.profit += x.profit;
      }
      const comparison = Array.from(byCake.values()).sort((a, b) => b.revenue - a.revenue);
      comparison.forEach((r) => { r.margin_pct = r.revenue > 0 ? Math.round((r.profit / r.revenue) * 1000) / 10 : 0; });
      return {
        revenue: rev,
        cost,
        net_profit: profit,
        margin_pct: rev > 0 ? Math.round((profit / rev) * 1000) / 10 : 0,
        units_sold: units,
        order_count: subset.length,
        top_selling_cake: comparison.reduce((b, r) => (!b || r.units_sold > b.units_sold ? r : b), null),
        highest_profit_cake: comparison.reduce((b, r) => (!b || r.profit > b.profit ? r : b), null),
        cake_comparison: comparison,
      };
    };

    const d7 = new Date(now); d7.setDate(d7.getDate() - 6); d7.setHours(0, 0, 0, 0);
    const d30 = new Date(now); d30.setDate(d30.getDate() - 29); d30.setHours(0, 0, 0, 0);
    const todaySales = enriched.filter((x) => x._day === todayStr);
    const weekSales = enriched.filter((x) => x._dt >= d7);
    const monthSales = enriched.filter((x) => x._dt >= d30);
    const periodSales = period === "weekly" ? weekSales : period === "monthly" ? monthSales : todaySales;
    const periodStats = summarize(periodSales);

    const trend = [];
    if (period === "daily") {
      for (let h = 8; h < 22; h += 1) {
        const b = todaySales.filter((x) => x._dt.getHours() === h);
        trend.push({ label: `${h > 12 ? h - 12 : h}${h < 12 ? "AM" : "PM"}`, revenue: b.reduce((a, x) => a + x.revenue, 0), profit: b.reduce((a, x) => a + x.profit, 0), units: b.reduce((a, x) => a + x.quantity, 0) });
      }
    } else {
      const days = period === "weekly" ? 7 : 30;
      for (let off = days - 1; off >= 0; off -= 1) {
        const d = new Date(now); d.setDate(d.getDate() - off);
        const dk = dayKey(d);
        const b = enriched.filter((x) => x._day === dk);
        trend.push({ label: period === "weekly" ? (off === 0 ? "Today" : d.toLocaleDateString("en-US", { weekday: "short" })) : d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }), revenue: b.reduce((a, x) => a + x.revenue, 0), profit: b.reduce((a, x) => a + x.profit, 0), units: b.reduce((a, x) => a + x.quantity, 0) });
      }
    }

    const hourSrc = periodSales.length ? periodSales : weekSales;
    const peakHours = [];
    const counts = Array.from({ length: 24 }, (_, h) => hourSrc.filter((x) => x._dt.getHours() === h));
    const maxU = Math.max(0, ...counts.slice(8, 22).map((b) => b.reduce((a, x) => a + x.quantity, 0)));
    for (let h = 8; h < 22; h += 1) {
      const b = counts[h];
      const u = b.reduce((a, x) => a + x.quantity, 0);
      peakHours.push({ hour: h, label: `${h > 12 ? h - 12 : h}${h < 12 ? "a" : "p"}`, revenue: b.reduce((a, x) => a + x.revenue, 0), units: u, is_peak: maxU > 0 && u >= maxU * 0.78 });
    }

    const lowStock = db.cakes.filter((c) => c.is_available && c.stock_qty <= threshold);
    const recommendations = [];
    if (lowStock.length) {
      recommendations.push({ type: "stock_alert", severity: "warning", title: `Low tray alert: ${lowStock[0].name} (${lowStock[0].stock_qty} left)`, detail: `Below your ${threshold}-unit threshold. Prep a fresh batch soon.`, meta: { out_of_stock: false, name: lowStock[0].name, stock_qty: lowStock[0].stock_qty, threshold } });
    }

    return {
      period,
      today_summary: { ...summarize(todaySales), low_stock_cakes: lowStock },
      recommendations,
      analytics: { summary: periodStats, trend, peak_hours: peakHours, cake_comparison: periodStats.cake_comparison, sales: periodSales.map(({ _dt, _day, ...r }) => r) },
    };
  }

  async function request(url, options = {}) {
    let response;
    try {
      const headers = options.body instanceof FormData
        ? (options.headers || {})
        : { "Content-Type": "application/json", ...(options.headers || {}) };

      response = await fetch(url, { ...options, headers });
    } catch (_) {
      const err = new Error("Offline or server unreachable. Check your connection and retry.");
      err.code = "NETWORK_OFFLINE";
      throw err;
    }

    const contentType = response.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");
    if (!isJson && (response.status === 404 || response.status === 200)) {
      const staticErr = new Error("STATIC_ONLY_HOST");
      staticErr.code = "STATIC_ONLY_HOST";
      throw staticErr;
    }

    let data = null;
    try {
      data = await response.json();
    } catch (_) {
      data = null;
    }

    if (!response.ok) {
      const message = (data && data.error) || `Request failed (${response.status})`;
      const err = new Error(message);
      err.code = (data && data.code) || `HTTP_${response.status}`;
      err.status = response.status;
      throw err;
    }

    return data;
  }

  return {
    async bootstrap(period = "daily") {
      try {
        return await request(`/api/bootstrap?period=${encodeURIComponent(period)}`);
      } catch (err) {
        if (err.code === "STATIC_ONLY_HOST") {
          staticMode = true;
          const db = loadStaticDb();
          return {
            health: { ok: true, provider: "static_browser", configured: true, storage: "browser_local", database: "Browser Storage" },
            cakes: db.cakes,
            settings: db.settings,
            dashboard: computeStaticDashboard(db, period),
          };
        }
        throw err;
      }
    },
    async getDashboard(period = "daily") {
      if (staticMode) return computeStaticDashboard(loadStaticDb(), period);
      return request(`/api/dashboard?period=${encodeURIComponent(period)}`);
    },
    async getCakes() {
      if (staticMode) return { cakes: loadStaticDb().cakes };
      return request("/api/cakes");
    },
    async createCake(payload) {
      if (staticMode) {
        const db = loadStaticDb();
        const cake = { id: `cake-${Date.now()}`, ...payload, created_at: new Date().toISOString() };
        db.cakes.unshift(cake);
        saveStaticDb(db);
        return { cake };
      }
      return request("/api/cakes", { method: "POST", body: JSON.stringify(payload) });
    },
    async updateCake(id, payload) {
      if (staticMode) {
        const db = loadStaticDb();
        const idx = db.cakes.findIndex((c) => c.id === id);
        if (idx >= 0) db.cakes[idx] = { ...db.cakes[idx], ...payload };
        saveStaticDb(db);
        return { cake: db.cakes[idx] };
      }
      return request(`/api/cakes/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(payload) });
    },
    async deleteCake(id) {
      if (staticMode) {
        const db = loadStaticDb();
        db.cakes = db.cakes.filter((c) => c.id !== id);
        db.sales = db.sales.filter((s) => s.cake_id !== id);
        saveStaticDb(db);
        return { deleted: true, id };
      }
      return request(`/api/cakes/${encodeURIComponent(id)}`, { method: "DELETE" });
    },
    async uploadImage(file) {
      if (staticMode) {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve({ image_url: reader.result });
          reader.onerror = () => reject(new Error("Could not read image file."));
          reader.readAsDataURL(file);
        });
      }
      const form = new FormData();
      form.append("file", file);
      return request("/api/upload-image", { method: "POST", body: form });
    },
    async createSale(payload) {
      if (staticMode) {
        const db = loadStaticDb();
        const c = db.cakes.find((x) => x.id === payload.cake_id);
        const sale = { id: `sale-${Date.now()}`, cake_id: payload.cake_id, quantity: payload.quantity, unit_price: payload.unit_price ?? c.selling_price, unit_cost: c.cost_price, sold_at: payload.sold_at || new Date().toISOString() };
        db.sales.unshift(sale);
        if (c) c.stock_qty = Math.max(0, c.stock_qty - payload.quantity);
        saveStaticDb(db);
        return { sale };
      }
      return request("/api/sales", { method: "POST", body: JSON.stringify(payload) });
    },
    async deleteSale(id) {
      if (staticMode) {
        const db = loadStaticDb();
        const s = db.sales.find((x) => x.id === id);
        db.sales = db.sales.filter((x) => x.id !== id);
        if (s) {
          const c = db.cakes.find((x) => x.id === s.cake_id);
          if (c) c.stock_qty += s.quantity;
        }
        saveStaticDb(db);
        return { deleted: true, id };
      }
      return request(`/api/sales/${encodeURIComponent(id)}`, { method: "DELETE" });
    },
    async updateSettings(payload) {
      if (staticMode) {
        const db = loadStaticDb();
        db.settings = { ...db.settings, ...payload };
        saveStaticDb(db);
        return { settings: db.settings };
      }
      return request("/api/settings", { method: "PATCH", body: JSON.stringify(payload) });
    },
    async resetDemo() {
      if (staticMode) {
        const seeded = buildStaticSeed();
        saveStaticDb(seeded);
        return { reset: true };
      }
      return request("/api/seed/reset", { method: "POST" });
    },
  };
})();
