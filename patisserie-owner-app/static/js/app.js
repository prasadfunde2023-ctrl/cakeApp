/**
 * Crumb & Cream — Patisserie Owner Studio
 * Interactive client state backed by persistent SQLite/Supabase REST API.
 */
(() => {
  const FALLBACK_IMG = "/static/img/cakes/fallback-pastry.svg";
  const I18n = window.PatisserieI18n;

  const state = {
    activeTab: "catalog",
    period: "daily",
    cakeChartMetric: "revenue",
    catalogCategory: "All",
    catalogSearch: "",
    selectedSaleCakeId: null,
    language: localStorage.getItem("patisserie_lang") || "en",
    theme: localStorage.getItem("patisserie_theme") || "light",
    cakes: [],
    settings: {
      shop_name: "Crumb & Cream",
      currency: "₹",
      low_stock_threshold: "4",
      daily_target_revenue: "8500",
      language: "en",
      theme: "light",
    },
    health: {
      ok: true,
      provider: "sqlite",
      storage: "local_disk",
    },
    dashboard: null,
    isLoading: true,
    toastTimer: null,
    lastUndoSaleId: null,
  };

  const els = {
    statusClock: document.getElementById("statusClock"),
    shopNameHeading: document.getElementById("shopNameHeading"),
    brandSubtitle: document.getElementById("brandSubtitle"),
    dbStatusDot: document.getElementById("dbStatusDot"),
    langToggleBtn: document.getElementById("langToggleBtn"),
    langToggleLabel: document.getElementById("langToggleLabel"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeMoonIcon: document.getElementById("themeMoonIcon"),
    themeSunIcon: document.getElementById("themeSunIcon"),
    connectionBanner: document.getElementById("connectionBanner"),
    connectionTitle: document.getElementById("connectionTitle"),
    connectionMessage: document.getElementById("connectionMessage"),
    retryConnectBtn: document.getElementById("retryConnectBtn"),
    resetDemoBtn: document.getElementById("resetDemoBtn"),

    // Tabs & Nav
    navItems: Array.from(document.querySelectorAll(".nav-item")),
    tabViews: Array.from(document.querySelectorAll(".tab-view")),
    scrollArea: document.getElementById("appScrollArea"),

    // Catalog
    catalogCountLabel: document.getElementById("catalogCountLabel"),
    catalogSearchInput: document.getElementById("catalogSearchInput"),
    clearCatalogSearch: document.getElementById("clearCatalogSearch"),
    catalogFilterPills: document.getElementById("catalogFilterPills"),
    catalogList: document.getElementById("catalogList"),
    openAddCakeBtn: document.getElementById("openAddCakeBtn"),

    // Log Sale
    saleEntryForm: document.getElementById("saleEntryForm"),
    saleCakePicker: document.getElementById("saleCakePicker"),
    selectedCakeStockHint: document.getElementById("selectedCakeStockHint"),
    saleQtyInput: document.getElementById("saleQtyInput"),
    qtyMinusBtn: document.getElementById("qtyMinusBtn"),
    qtyPlusBtn: document.getElementById("qtyPlusBtn"),
    saleUnitPriceInput: document.getElementById("saleUnitPriceInput"),
    resetUnitPriceBtn: document.getElementById("resetUnitPriceBtn"),
    saleCostNote: document.getElementById("saleCostNote"),
    timeSlotPills: document.getElementById("timeSlotPills"),
    saleTimestampInput: document.getElementById("saleTimestampInput"),
    setNowTimeBtn: document.getElementById("setNowTimeBtn"),
    previewRevenue: document.getElementById("previewRevenue"),
    previewCost: document.getElementById("previewCost"),
    previewProfit: document.getElementById("previewProfit"),
    saleFormError: document.getElementById("saleFormError"),
    submitSaleBtn: document.getElementById("submitSaleBtn"),
    todayLogCountBadge: document.getElementById("todayLogCountBadge"),
    todaySalesFeed: document.getElementById("todaySalesFeed"),

    // Today / Insights
    todayDateLabel: document.getElementById("todayDateLabel"),
    todaySettingsBtn: document.getElementById("todaySettingsBtn"),
    todayNetProfit: document.getElementById("todayNetProfit"),
    todayMarginBadge: document.getElementById("todayMarginBadge"),
    todayRevenue: document.getElementById("todayRevenue"),
    todayCost: document.getElementById("todayCost"),
    todayUnits: document.getElementById("todayUnits"),
    todayGoalText: document.getElementById("todayGoalText"),
    todayGoalBar: document.getElementById("todayGoalBar"),
    topSellingCard: document.getElementById("topSellingCard"),
    highestProfitCard: document.getElementById("highestProfitCard"),
    recommendationsList: document.getElementById("recommendationsList"),
    prepAlertCount: document.getElementById("prepAlertCount"),
    prepList: document.getElementById("prepList"),

    // Analytics
    periodSwitcher: document.getElementById("periodSwitcher"),
    anaRevenue: document.getElementById("anaRevenue"),
    anaProfit: document.getElementById("anaProfit"),
    anaCost: document.getElementById("anaCost"),
    anaMostSold: document.getElementById("anaMostSold"),
    trendChartSubtitle: document.getElementById("trendChartSubtitle"),
    trendChartWrap: document.getElementById("trendChartWrap"),
    cakeChartMetricToggle: document.getElementById("cakeChartMetricToggle"),
    cakeComparisonWrap: document.getElementById("cakeComparisonWrap"),
    peakHourBadge: document.getElementById("peakHourBadge"),
    peakHoursChartWrap: document.getElementById("peakHoursChartWrap"),
    historyCountBadge: document.getElementById("historyCountBadge"),
    historySalesFeed: document.getElementById("historySalesFeed"),

    // Cake Modal
    cakeModalBackdrop: document.getElementById("cakeModalBackdrop"),
    cakeModalTitle: document.getElementById("cakeModalTitle"),
    closeCakeModalBtn: document.getElementById("closeCakeModalBtn"),
    cakeForm: document.getElementById("cakeForm"),
    cakeIdInput: document.getElementById("cakeIdInput"),
    cakeImagePreview: document.getElementById("cakeImagePreview"),
    cakeImageFileInput: document.getElementById("cakeImageFileInput"),
    uploadBtnLabel: document.getElementById("uploadBtnLabel"),
    cakeImageUrlInput: document.getElementById("cakeImageUrlInput"),
    cakeNameInput: document.getElementById("cakeNameInput"),
    cakeCategoryInput: document.getElementById("cakeCategoryInput"),
    cakeStockInput: document.getElementById("cakeStockInput"),
    cakePriceInput: document.getElementById("cakePriceInput"),
    cakeCostInput: document.getElementById("cakeCostInput"),
    cakeModalMarginStrip: document.getElementById("cakeModalMarginStrip"),
    cakeDescInput: document.getElementById("cakeDescInput"),
    cakeAvailableToggle: document.getElementById("cakeAvailableToggle"),
    cakeFormError: document.getElementById("cakeFormError"),
    deleteCakeBtn: document.getElementById("deleteCakeBtn"),
    saveCakeBtn: document.getElementById("saveCakeBtn"),

    // Settings Modal
    openSettingsBtn: document.getElementById("openSettingsBtn"),
    settingsModalBackdrop: document.getElementById("settingsModalBackdrop"),
    closeSettingsModalBtn: document.getElementById("closeSettingsModalBtn"),
    settingsForm: document.getElementById("settingsForm"),
    dbProviderBadge: document.getElementById("dbProviderBadge"),
    dbStorageBadge: document.getElementById("dbStorageBadge"),
    dbStatusNote: document.getElementById("dbStatusNote"),
    settingShopName: document.getElementById("settingShopName"),
    settingLanguage: document.getElementById("settingLanguage"),
    settingTheme: document.getElementById("settingTheme"),
    settingCurrency: document.getElementById("settingCurrency"),
    settingLowStock: document.getElementById("settingLowStock"),
    settingDailyGoal: document.getElementById("settingDailyGoal"),
    settingsFormError: document.getElementById("settingsFormError"),
    saveSettingsBtn: document.getElementById("saveSettingsBtn"),

    // Toast
    toastBar: document.getElementById("toastBar"),
    toastMessage: document.getElementById("toastMessage"),
    toastUndoBtn: document.getElementById("toastUndoBtn"),
  };

  function tr(key, vars = {}) {
    return I18n.t(state.language, key, vars);
  }

  function currency() {
    return state.settings.currency || "₹";
  }

  function lowStockThreshold() {
    return Math.max(1, parseInt(state.settings.low_stock_threshold || "4", 10) || 4);
  }

  function escapeHtml(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtMoney(val, showPlus = false) {
    const num = Number(val || 0);
    const abs = Math.abs(num);
    const formatted = Number.isInteger(abs)
      ? abs.toLocaleString("en-IN")
      : abs.toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    const sym = currency();
    if (num < 0) return `-${sym}${formatted}`;
    if (showPlus && num > 0) return `+${sym}${formatted}`;
    return `${sym}${formatted}`;
  }

  function toLocalDatetimeInputValue(date) {
    const pad = (n) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  function formatDisplayTime(isoStr) {
    const dt = new Date(isoStr);
    if (Number.isNaN(dt.getTime())) return isoStr;
    return dt.toLocaleString(state.language === "mr" ? "mr-IN" : undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function updateClock() {
    const now = new Date();
    const h = now.getHours() % 12 || 12;
    const m = String(now.getMinutes()).padStart(2, "0");
    if (els.statusClock) els.statusClock.textContent = `${h}:${m}`;
    if (els.todayDateLabel) {
      els.todayDateLabel.textContent = now.toLocaleDateString(
        state.language === "mr" ? "mr-IN" : undefined,
        {
          weekday: "long",
          month: "short",
          day: "numeric",
        }
      );
    }
  }

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    state.theme = resolved;
    localStorage.setItem("patisserie_theme", resolved);
    document.body.classList.toggle("dark-mode", resolved === "dark");
    if (els.themeMoonIcon && els.themeSunIcon) {
      els.themeMoonIcon.classList.toggle("hidden", resolved === "dark");
      els.themeSunIcon.classList.toggle("hidden", resolved === "light");
    }
  }

  function applyLanguage(lang) {
    const resolved = lang === "mr" ? "mr" : "en";
    state.language = resolved;
    localStorage.setItem("patisserie_lang", resolved);
    document.documentElement.lang = resolved;

    if (els.langToggleLabel) {
      els.langToggleLabel.textContent = resolved === "en" ? "मराठी" : "EN";
    }

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key) node.textContent = tr(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      if (key) node.setAttribute("placeholder", tr(key));
    });

    updateClock();
  }

  function showToast(message, undoSaleId = null) {
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.lastUndoSaleId = undoSaleId;
    els.toastMessage.textContent = message;
    els.toastUndoBtn.textContent = tr("undo");
    if (undoSaleId) {
      els.toastUndoBtn.classList.remove("hidden");
    } else {
      els.toastUndoBtn.classList.add("hidden");
    }
    els.toastBar.classList.remove("hidden");
    state.toastTimer = setTimeout(() => {
      els.toastBar.classList.add("hidden");
      state.lastUndoSaleId = null;
    }, undoSaleId ? 5200 : 2800);
  }

  function setConnectionState(ok, title = "", msg = "") {
    if (ok) {
      els.dbStatusDot.classList.remove("offline");
      els.connectionBanner.classList.add("hidden");
    } else {
      els.dbStatusDot.classList.add("offline");
      els.connectionTitle.textContent = title || tr("db_offline");
      els.connectionMessage.textContent = msg;
      els.retryConnectBtn.textContent = tr("retry");
      els.connectionBanner.classList.remove("hidden");
    }
  }

  function syncCurrencySymbols() {
    document.querySelectorAll(".currency-sym").forEach((el) => {
      el.textContent = currency();
    });
  }

  function renderHeader() {
    els.shopNameHeading.textContent = state.settings.shop_name || "Crumb & Cream";
    els.brandSubtitle.textContent = state.health.provider === "supabase"
      ? tr("subtitle_supabase")
      : tr("subtitle_sqlite");
    syncCurrencySymbols();
  }

  function renderCatalogSkeletons() {
    els.catalogList.innerHTML = `
      <div class="skeleton-card"></div>
      <div class="skeleton-card"></div>
      <div class="skeleton-card"></div>
      <div class="skeleton-card"></div>
    `;
  }

  function renderCatalog() {
    if (state.isLoading) {
      els.catalogCountLabel.textContent = tr("loading_catalog");
      renderCatalogSkeletons();
      return;
    }

    const q = state.catalogSearch.trim().toLowerCase();
    const cat = state.catalogCategory;
    const threshold = lowStockThreshold();

    const filtered = state.cakes.filter((c) => {
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        (c.description || "").toLowerCase().includes(q);
      if (!matchesSearch) return false;
      if (cat === "All") return true;
      if (cat === "Low Stock") return c.stock_qty <= threshold;
      return c.category.toLowerCase() === cat.toLowerCase();
    });

    const totalCount = state.cakes.length;
    const availCount = state.cakes.filter((c) => c.is_available).length;
    els.catalogCountLabel.textContent = tr("catalog_count", { total: totalCount, active: availCount });

    if (filtered.length === 0) {
      els.catalogList.innerHTML = `
        <div class="empty-state">
          ${escapeHtml(tr("no_cakes_match", { q: state.catalogSearch || I18n.catLabel(state.language, state.catalogCategory) }))}
        </div>
      `;
      return;
    }

    els.catalogList.innerHTML = filtered
      .map((cake) => {
        const profitUnit = cake.selling_price - cake.cost_price;
        const marginPct = cake.selling_price > 0
          ? Math.round((profitUnit / cake.selling_price) * 100)
          : 0;
        const imgSrc = cake.image_url || FALLBACK_IMG;
        const stockClass = cake.stock_qty === 0 ? "out" : cake.stock_qty <= threshold ? "low" : "";
        const stockText = cake.stock_qty === 0
          ? tr("out_of_stock")
          : `${cake.stock_qty} ${tr("left")}`;
        const marginClass = marginPct < 30 ? "thin" : "";

        return `
          <article class="cake-card ${cake.is_available ? "" : "paused"}" data-cake-id="${escapeHtml(cake.id)}">
            <div class="cake-card-top">
              <img
                class="cake-thumb"
                src="${escapeHtml(imgSrc)}"
                alt="${escapeHtml(cake.name)}"
                onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"
              />
              <div class="cake-info">
                <div class="cake-badge-row">
                  <span class="category-badge">${escapeHtml(I18n.catLabel(state.language, cake.category))}</span>
                  ${cake.is_available ? "" : `<span class="paused-badge">${escapeHtml(tr("paused"))}</span>`}
                </div>
                <h3 class="cake-name">${escapeHtml(cake.name)}</h3>
                <p class="cake-desc">${escapeHtml(cake.description || tr("freshly_baked_desc"))}</p>
              </div>
              <button type="button" class="edit-pill-btn" data-action="edit" data-id="${escapeHtml(cake.id)}">${escapeHtml(tr("edit"))}</button>
            </div>
            <div class="cake-metrics-row">
              <span class="cake-price">${fmtMoney(cake.selling_price)}</span>
              <span class="cake-cost">${escapeHtml(tr("cost"))} ${fmtMoney(cake.cost_price)}</span>
              <span class="margin-pill ${marginClass}">${fmtMoney(profitUnit, true)} (${marginPct}%)</span>
              <button
                type="button"
                class="stock-pill ${stockClass}"
                data-action="restock-one"
                data-id="${escapeHtml(cake.id)}"
                title="${escapeHtml(tr("tap_restock_title"))}"
              >${escapeHtml(stockText)}</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function getSelectedSaleCake() {
    if (!state.cakes.length) return null;
    const found = state.cakes.find((c) => c.id === state.selectedSaleCakeId);
    if (found) return found;
    const firstAvail = state.cakes.find((c) => c.is_available) || state.cakes[0];
    state.selectedSaleCakeId = firstAvail.id;
    return firstAvail;
  }

  function updateSalePreview() {
    const cake = getSelectedSaleCake();
    const qty = Math.max(1, parseInt(els.saleQtyInput.value || "1", 10) || 1);
    const price = parseFloat(els.saleUnitPriceInput.value);
    const unitPrice = Number.isFinite(price) && price >= 0 ? price : (cake ? cake.selling_price : 0);
    const unitCost = cake ? cake.cost_price : 0;

    const rev = qty * unitPrice;
    const cost = qty * unitCost;
    const profit = rev - cost;

    els.previewRevenue.textContent = fmtMoney(rev);
    els.previewCost.textContent = fmtMoney(cost);
    els.previewProfit.textContent = fmtMoney(profit, true);
    els.previewProfit.className = profit >= 0 ? "profit-pos" : "profit-neg";
    els.submitSaleBtn.textContent = `${tr("log_sale_btn")} • ${fmtMoney(rev)}`;
  }

  function renderSaleLogger() {
    const selected = getSelectedSaleCake();

    if (!state.cakes.length) {
      els.saleCakePicker.innerHTML = `<div class="empty-state">${escapeHtml(tr("add_cake_first"))}</div>`;
      els.selectedCakeStockHint.textContent = tr("no_items");
      updateSalePreview();
      return;
    }

    els.saleCakePicker.innerHTML = state.cakes
      .map((cake) => {
        const isSel = selected && cake.id === selected.id;
        const imgSrc = cake.image_url || FALLBACK_IMG;
        return `
          <button
            type="button"
            class="picker-cake-chip ${isSel ? "selected" : ""} ${cake.is_available ? "" : "disabled"}"
            data-pick-id="${escapeHtml(cake.id)}"
          >
            <div class="picker-chip-top">
              <img src="${escapeHtml(imgSrc)}" alt="" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" />
              <span class="picker-chip-stock">${cake.stock_qty} ${escapeHtml(tr("left"))}</span>
            </div>
            <span class="picker-chip-name">${escapeHtml(cake.name)}</span>
            <span class="picker-chip-price">${fmtMoney(cake.selling_price)}</span>
          </button>
        `;
      })
      .join("");

    if (selected) {
      els.selectedCakeStockHint.textContent = `${selected.stock_qty} ${tr("in_stock")}${selected.is_available ? "" : ` • ${tr("paused")}`}`;
      if (!els.saleUnitPriceInput.dataset.customEdited) {
        els.saleUnitPriceInput.value = selected.selling_price;
      }
      els.saleCostNote.textContent = `${tr("unit_cost")}: ${fmtMoney(selected.cost_price)}`;
    }

    updateSalePreview();
    renderTodaySalesFeed();
  }

  function renderSaleRows(container, salesList) {
    if (!salesList || salesList.length === 0) {
      container.innerHTML = `<div class="empty-state">${escapeHtml(tr("no_sales_period"))}</div>`;
      return;
    }

    container.innerHTML = salesList
      .map((sale) => {
        const imgSrc = sale.cake_image_url || FALLBACK_IMG;
        const profitClass = sale.profit >= 0 ? "profit-pos" : "profit-neg";
        return `
          <div class="sale-row-card">
            <img class="sale-row-thumb" src="${escapeHtml(imgSrc)}" alt="" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" />
            <div class="sale-row-info">
              <div class="sale-row-title">${escapeHtml(sale.cake_name)} &times; ${sale.quantity}</div>
              <div class="sale-row-meta">${escapeHtml(formatDisplayTime(sale.sold_at))} &bull; @ ${fmtMoney(sale.unit_price)}</div>
            </div>
            <div class="sale-row-right">
              <span class="sale-row-rev">${fmtMoney(sale.revenue)}</span>
              <span class="sale-row-profit ${profitClass}">${fmtMoney(sale.profit, true)}</span>
              <button type="button" class="undo-sale-btn" data-delete-sale="${escapeHtml(sale.id)}">${escapeHtml(tr("undo"))}</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderTodaySalesFeed() {
    const dash = state.dashboard;
    if (!dash) return;
    const allPeriodSales = dash.analytics ? dash.analytics.sales : [];
    const todaySales = state.period === "daily"
      ? allPeriodSales
      : allPeriodSales.filter((s) => {
          const dt = new Date(s.sold_at);
          const now = new Date();
          return (
            dt.getFullYear() === now.getFullYear() &&
            dt.getMonth() === now.getMonth() &&
            dt.getDate() === now.getDate()
          );
        });

    const unitWord = todaySales.length === 1 ? tr("entry_one") : tr("entry_many");
    els.todayLogCountBadge.textContent = `${todaySales.length} ${unitWord}`;
    renderSaleRows(els.todaySalesFeed, todaySales);
  }

  function renderTodayInsights() {
    const dash = state.dashboard;
    if (!dash) return;

    const today = dash.today_summary;
    const goal = Math.max(1, parseFloat(state.settings.daily_target_revenue || "8500") || 8500);
    const pct = Math.min(100, Math.round((today.revenue / goal) * 100));

    els.todayNetProfit.textContent = fmtMoney(today.net_profit, true);
    els.todayMarginBadge.textContent = `${today.margin_pct}% ${tr("margin")}`;
    els.todayRevenue.textContent = fmtMoney(today.revenue);
    els.todayCost.textContent = fmtMoney(today.cost);
    els.todayUnits.textContent = `${today.units_sold} ${tr("pcs")}`;
    els.todayGoalText.textContent = `${fmtMoney(today.revenue)} / ${fmtMoney(goal)}`;
    els.todayGoalBar.style.width = `${pct}%`;

    if (today.top_selling_cake) {
      els.topSellingCard.innerHTML = `
        <strong>${escapeHtml(today.top_selling_cake.name)}</strong>
        <span>${today.top_selling_cake.units_sold} ${escapeHtml(tr("sold_label"))} &bull; ${fmtMoney(today.top_selling_cake.revenue)}</span>
      `;
    } else {
      els.topSellingCard.innerHTML = `<strong>&mdash;</strong><span>${escapeHtml(tr("no_sales_today"))}</span>`;
    }

    if (today.highest_profit_cake) {
      els.highestProfitCard.innerHTML = `
        <strong>${escapeHtml(today.highest_profit_cake.name)}</strong>
        <span>${fmtMoney(today.highest_profit_cake.profit, true)} (${today.highest_profit_cake.margin_pct}%)</span>
      `;
    } else {
      els.highestProfitCard.innerHTML = `<strong>&mdash;</strong><span>${escapeHtml(tr("no_sales_today"))}</span>`;
    }

    const recs = dash.recommendations || [];
    if (recs.length === 0) {
      els.recommendationsList.innerHTML = `<div class="empty-state">${escapeHtml(tr("no_insights"))}</div>`;
    } else {
      els.recommendationsList.innerHTML = recs
        .map((r) => {
          const localized = I18n.formatRecommendation(state.language, r);
          return `
            <div class="insight-card ${escapeHtml(r.severity || "info")}">
              <span class="insight-dot"></span>
              <div>
                <h4>${escapeHtml(localized.title)}</h4>
                <p>${escapeHtml(localized.detail)}</p>
              </div>
            </div>
          `;
        })
        .join("");
    }

    const threshold = lowStockThreshold();
    const prepItems = state.cakes
      .filter((c) => c.stock_qty <= threshold)
      .sort((a, b) => a.stock_qty - b.stock_qty);

    const alertWord = prepItems.length === 1 ? tr("alert_one") : tr("alert_many");
    els.prepAlertCount.textContent = `${prepItems.length} ${alertWord}`;
    if (prepItems.length === 0) {
      els.prepList.innerHTML = `<div class="empty-state">${escapeHtml(tr("all_well_stocked", { t: threshold }))}</div>`;
    } else {
      els.prepList.innerHTML = prepItems
        .map(
          (c) => `
          <div class="prep-row-card">
            <div class="prep-left">
              <strong>${escapeHtml(c.name)}</strong>
              <span>${c.stock_qty === 0 ? escapeHtml(tr("out_of_stock")) : escapeHtml(tr("only_left", { n: c.stock_qty }))} &bull; ${escapeHtml(I18n.catLabel(state.language, c.category))}</span>
            </div>
            <div class="prep-actions">
              <button type="button" class="prep-btn" data-prep-id="${escapeHtml(c.id)}" data-add="1">+1</button>
              <button type="button" class="prep-btn primary" data-prep-id="${escapeHtml(c.id)}" data-add="5">${escapeHtml(tr("baked_plus_5"))}</button>
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  function renderAnalytics() {
    const dash = state.dashboard;
    if (!dash || !dash.analytics) return;

    const { summary, trend, peak_hours: peakHours, cake_comparison: comparison, sales } = dash.analytics;

    els.anaRevenue.textContent = fmtMoney(summary.revenue);
    els.anaProfit.textContent = fmtMoney(summary.net_profit, true);
    els.anaProfit.className = summary.net_profit >= 0 ? "profit-pos" : "profit-neg";
    els.anaCost.textContent = fmtMoney(summary.cost);
    els.anaMostSold.textContent = summary.top_selling_cake
      ? `${summary.top_selling_cake.name} (${summary.top_selling_cake.units_sold})`
      : "—";

    const subLabels = {
      daily: tr("trend_daily"),
      weekly: tr("trend_weekly"),
      monthly: tr("trend_monthly"),
    };
    els.trendChartSubtitle.textContent = subLabels[state.period] || tr("trend_daily");

    window.PatisserieCharts.renderTrendChart(els.trendChartWrap, trend, currency(), tr("no_trend_data"));
    window.PatisserieCharts.renderCakeComparison(
      els.cakeComparisonWrap,
      comparison,
      state.cakeChartMetric,
      currency(),
      tr("no_cake_sales"),
      tr("pcs")
    );
    window.PatisserieCharts.renderPeakHoursChart(els.peakHoursChartWrap, peakHours, currency(), tr("no_hourly_sales"));

    const topPeak = (peakHours || []).reduce(
      (best, cur) => (cur.units > (best ? best.units : 0) ? cur : best),
      null
    );
    els.peakHourBadge.textContent = topPeak && topPeak.units > 0
      ? `${tr("peak_prefix")}: ${topPeak.label} (${topPeak.units} ${tr("pcs")})`
      : tr("no_peak");

    els.historyCountBadge.textContent = `${sales.length} ${tr("records")}`;
    renderSaleRows(els.historySalesFeed, sales);
  }

  function renderAll() {
    applyTheme(state.theme);
    applyLanguage(state.language);
    renderHeader();
    renderCatalog();
    renderSaleLogger();
    renderTodayInsights();
    renderAnalytics();
  }

  async function refreshAll(period = state.period) {
    try {
      const data = await window.PatisserieAPI.bootstrap(period);
      state.isLoading = false;
      state.health = data.health || state.health;
      state.cakes = data.cakes || [];
      state.settings = { ...state.settings, ...(data.settings || {}) };
      if (data.settings && data.settings.language) {
        state.language = data.settings.language;
      }
      if (data.settings && data.settings.theme) {
        state.theme = data.settings.theme;
      }
      state.dashboard = data.dashboard;
      setConnectionState(true);
      renderAll();
    } catch (err) {
      state.isLoading = false;
      setConnectionState(
        false,
        err.code === "DB_UNAVAILABLE" ? tr("db_unconfigured") : tr("db_offline"),
        err.message
      );
      renderAll();
    }
  }

  async function refreshDashboardOnly(period = state.period) {
    try {
      const dash = await window.PatisserieAPI.getDashboard(period);
      state.dashboard = dash;
      setConnectionState(true);
      renderTodaySalesFeed();
      renderTodayInsights();
      renderAnalytics();
    } catch (err) {
      showToast(err.message);
    }
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    els.navItems.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    els.tabViews.forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${tabName}`);
    });
    els.scrollArea.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateCakeModalMargin() {
    const price = parseFloat(els.cakePriceInput.value);
    const cost = parseFloat(els.cakeCostInput.value);
    if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(cost) || cost < 0) {
      els.cakeModalMarginStrip.innerHTML = `${escapeHtml(tr("est_profit"))}: <strong>${fmtMoney(0)} (0%)</strong>`;
      els.cakeModalMarginStrip.classList.remove("warn");
      return;
    }
    const profit = price - cost;
    const pct = Math.round((profit / price) * 100);
    els.cakeModalMarginStrip.innerHTML = `${escapeHtml(tr("est_profit"))}: <strong>${fmtMoney(profit, true)} (${pct}%)</strong>`;
    els.cakeModalMarginStrip.classList.toggle("warn", pct < 30 || profit < 0);
  }

  function openCakeModal(cake = null) {
    els.cakeFormError.classList.add("hidden");
    els.cakeImageFileInput.value = "";
    els.uploadBtnLabel.textContent = tr("upload_photo");

    if (cake) {
      els.cakeModalTitle.textContent = tr("edit_bakery_item");
      els.cakeIdInput.value = cake.id;
      els.cakeNameInput.value = cake.name;
      els.cakeCategoryInput.value = cake.category;
      els.cakeStockInput.value = cake.stock_qty;
      els.cakePriceInput.value = cake.selling_price;
      els.cakeCostInput.value = cake.cost_price;
      els.cakeDescInput.value = cake.description || "";
      els.cakeImageUrlInput.value = cake.image_url || "";
      els.cakeImagePreview.src = cake.image_url || FALLBACK_IMG;
      els.cakeAvailableToggle.checked = Boolean(cake.is_available);
      els.deleteCakeBtn.classList.remove("hidden");
    } else {
      els.cakeModalTitle.textContent = tr("add_new_cake");
      els.cakeIdInput.value = "";
      els.cakeNameInput.value = "";
      els.cakeCategoryInput.value = "Cakes";
      els.cakeStockInput.value = 6;
      els.cakePriceInput.value = "";
      els.cakeCostInput.value = "";
      els.cakeDescInput.value = "";
      els.cakeImageUrlInput.value = "";
      els.cakeImagePreview.src = FALLBACK_IMG;
      els.cakeAvailableToggle.checked = true;
      els.deleteCakeBtn.classList.add("hidden");
    }

    updateCakeModalMargin();
    els.cakeModalBackdrop.classList.remove("hidden");
  }

  function closeCakeModal() {
    els.cakeModalBackdrop.classList.add("hidden");
  }

  function openSettingsModal() {
    els.settingsFormError.classList.add("hidden");
    els.dbProviderBadge.textContent = state.health.provider === "supabase" ? "Supabase (Postgres)" : "SQLite (Local SQL)";
    els.dbStorageBadge.textContent = state.health.storage === "supabase_storage" ? "Supabase Storage" : "Local Disk (/storage)";
    els.dbStatusNote.textContent = state.health.ok
      ? tr("db_connected_note", { db: state.health.database || "ready" })
      : tr("db_offline_note");

    els.settingShopName.value = state.settings.shop_name || "Crumb & Cream";
    els.settingLanguage.value = state.language;
    els.settingTheme.value = state.theme;
    els.settingCurrency.value = state.settings.currency || "₹";
    els.settingLowStock.value = state.settings.low_stock_threshold || "4";
    els.settingDailyGoal.value = state.settings.daily_target_revenue || "8500";
    els.settingsModalBackdrop.classList.remove("hidden");
  }

  function closeSettingsModal() {
    els.settingsModalBackdrop.classList.add("hidden");
  }

  async function toggleLanguageQuick() {
    const nextLang = state.language === "en" ? "mr" : "en";
    state.language = nextLang;
    state.settings.language = nextLang;
    renderAll();
    showToast(nextLang === "mr" ? tr("toast_lang_mr") : tr("toast_lang_en"));
    try {
      await window.PatisserieAPI.updateSettings({ language: nextLang });
    } catch (_) {
      // Keep local choice even if offline
    }
  }

  async function toggleThemeQuick() {
    const nextTheme = state.theme === "light" ? "dark" : "light";
    state.theme = nextTheme;
    state.settings.theme = nextTheme;
    renderAll();
    showToast(nextTheme === "dark" ? tr("toast_theme_dark") : tr("toast_theme_light"));
    try {
      await window.PatisserieAPI.updateSettings({ theme: nextTheme });
    } catch (_) {
      // Keep local choice even if offline
    }
  }

  function bindEvents() {
    els.langToggleBtn.addEventListener("click", toggleLanguageQuick);
    els.themeToggleBtn.addEventListener("click", toggleThemeQuick);

    els.navItems.forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    els.retryConnectBtn.addEventListener("click", () => refreshAll(state.period));
    els.resetDemoBtn.addEventListener("click", async () => {
      if (!window.confirm(tr("confirm_reset"))) return;
      try {
        els.resetDemoBtn.disabled = true;
        await window.PatisserieAPI.resetDemo();
        await refreshAll(state.period);
        showToast(tr("toast_demo_restored"));
      } catch (err) {
        showToast(err.message);
      } finally {
        els.resetDemoBtn.disabled = false;
      }
    });

    els.catalogSearchInput.addEventListener("input", (e) => {
      state.catalogSearch = e.target.value;
      els.clearCatalogSearch.classList.toggle("hidden", !state.catalogSearch);
      renderCatalog();
    });

    els.clearCatalogSearch.addEventListener("click", () => {
      state.catalogSearch = "";
      els.catalogSearchInput.value = "";
      els.clearCatalogSearch.classList.add("hidden");
      renderCatalog();
    });

    els.catalogFilterPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      state.catalogCategory = btn.dataset.category;
      els.catalogFilterPills.querySelectorAll(".filter-pill").forEach((p) => {
        p.classList.toggle("active", p === btn);
      });
      renderCatalog();
    });

    els.catalogList.addEventListener("click", async (e) => {
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;
      const cake = state.cakes.find((c) => c.id === btn.dataset.id);
      if (!cake) return;

      if (btn.dataset.action === "edit") {
        openCakeModal(cake);
      } else if (btn.dataset.action === "restock-one") {
        try {
          await window.PatisserieAPI.updateCake(cake.id, { stock_qty: cake.stock_qty + 1 });
          await refreshAll(state.period);
          showToast(tr("toast_baked_one", { name: cake.name }));
        } catch (err) {
          showToast(err.message);
        }
      }
    });

    els.openAddCakeBtn.addEventListener("click", () => openCakeModal(null));
    els.closeCakeModalBtn.addEventListener("click", closeCakeModal);
    els.cakeModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.cakeModalBackdrop) closeCakeModal();
    });

    els.cakePriceInput.addEventListener("input", updateCakeModalMargin);
    els.cakeCostInput.addEventListener("input", updateCakeModalMargin);

    els.cakeImageUrlInput.addEventListener("input", (e) => {
      const url = e.target.value.trim();
      els.cakeImagePreview.src = url || FALLBACK_IMG;
    });

    els.cakeImageFileInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      els.uploadBtnLabel.textContent = tr("uploading");
      try {
        const res = await window.PatisserieAPI.uploadImage(file);
        els.cakeImageUrlInput.value = res.image_url;
        els.cakeImagePreview.src = res.image_url;
        els.uploadBtnLabel.textContent = tr("uploaded");
      } catch (err) {
        els.cakeFormError.textContent = err.message;
        els.cakeFormError.classList.remove("hidden");
        els.uploadBtnLabel.textContent = tr("upload_photo");
      }
    });

    els.cakeForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      els.cakeFormError.classList.add("hidden");

      const name = els.cakeNameInput.value.trim();
      const sellingPrice = parseFloat(els.cakePriceInput.value);
      const costPrice = parseFloat(els.cakeCostInput.value);
      const stockQty = parseInt(els.cakeStockInput.value, 10);

      if (!name) {
        els.cakeFormError.textContent = tr("name_err");
        els.cakeFormError.classList.remove("hidden");
        return;
      }
      if (!Number.isFinite(sellingPrice) || sellingPrice <= 0) {
        els.cakeFormError.textContent = tr("selling_price_err");
        els.cakeFormError.classList.remove("hidden");
        return;
      }
      if (!Number.isFinite(costPrice) || costPrice < 0) {
        els.cakeFormError.textContent = tr("cost_err");
        els.cakeFormError.classList.remove("hidden");
        return;
      }
      if (!Number.isInteger(stockQty) || stockQty < 0) {
        els.cakeFormError.textContent = tr("stock_err");
        els.cakeFormError.classList.remove("hidden");
        return;
      }

      const payload = {
        name,
        category: els.cakeCategoryInput.value,
        selling_price: sellingPrice,
        cost_price: costPrice,
        stock_qty: stockQty,
        description: els.cakeDescInput.value.trim(),
        image_url: els.cakeImageUrlInput.value.trim(),
        is_available: els.cakeAvailableToggle.checked,
      };

      const id = els.cakeIdInput.value;
      els.saveCakeBtn.disabled = true;
      els.saveCakeBtn.textContent = tr("saving");

      try {
        if (id) {
          await window.PatisserieAPI.updateCake(id, payload);
          showToast(tr("toast_updated", { name }));
        } else {
          await window.PatisserieAPI.createCake(payload);
          showToast(tr("toast_added", { name }));
        }
        closeCakeModal();
        await refreshAll(state.period);
      } catch (err) {
        els.cakeFormError.textContent = err.message;
        els.cakeFormError.classList.remove("hidden");
      } finally {
        els.saveCakeBtn.disabled = false;
        els.saveCakeBtn.textContent = tr("save_item");
      }
    });

    els.deleteCakeBtn.addEventListener("click", async () => {
      const id = els.cakeIdInput.value;
      if (!id) return;
      if (!window.confirm(tr("confirm_delete_cake"))) return;
      els.deleteCakeBtn.disabled = true;
      try {
        await window.PatisserieAPI.deleteCake(id);
        closeCakeModal();
        await refreshAll(state.period);
        showToast(tr("toast_deleted"));
      } catch (err) {
        els.cakeFormError.textContent = err.message;
        els.cakeFormError.classList.remove("hidden");
      } finally {
        els.deleteCakeBtn.disabled = false;
      }
    });

    els.saleCakePicker.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-pick-id]");
      if (!btn) return;
      state.selectedSaleCakeId = btn.dataset.pickId;
      delete els.saleUnitPriceInput.dataset.customEdited;
      renderSaleLogger();
    });

    els.qtyMinusBtn.addEventListener("click", () => {
      const cur = parseInt(els.saleQtyInput.value || "1", 10) || 1;
      els.saleQtyInput.value = Math.max(1, cur - 1);
      updateSalePreview();
    });

    els.qtyPlusBtn.addEventListener("click", () => {
      const cur = parseInt(els.saleQtyInput.value || "1", 10) || 1;
      els.saleQtyInput.value = cur + 1;
      updateSalePreview();
    });

    document.querySelectorAll(".mini-chip[data-qty]").forEach((chip) => {
      chip.addEventListener("click", () => {
        els.saleQtyInput.value = chip.dataset.qty;
        updateSalePreview();
      });
    });

    els.saleQtyInput.addEventListener("input", updateSalePreview);
    els.saleUnitPriceInput.addEventListener("input", () => {
      els.saleUnitPriceInput.dataset.customEdited = "1";
      updateSalePreview();
    });

    els.resetUnitPriceBtn.addEventListener("click", () => {
      const cake = getSelectedSaleCake();
      delete els.saleUnitPriceInput.dataset.customEdited;
      if (cake) els.saleUnitPriceInput.value = cake.selling_price;
      updateSalePreview();
    });

    els.timeSlotPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".slot-pill");
      if (!btn) return;
      els.timeSlotPills.querySelectorAll(".slot-pill").forEach((p) => p.classList.toggle("active", p === btn));
      const slot = btn.dataset.slot;
      const now = new Date();
      if (slot === "now") {
        els.saleTimestampInput.value = toLocalDatetimeInputValue(now);
      } else {
        const [hh, mm] = slot.split(":").map((x) => parseInt(x, 10));
        const custom = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm);
        els.saleTimestampInput.value = toLocalDatetimeInputValue(custom);
      }
    });

    els.setNowTimeBtn.addEventListener("click", () => {
      els.saleTimestampInput.value = toLocalDatetimeInputValue(new Date());
      els.timeSlotPills.querySelectorAll(".slot-pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.slot === "now");
      });
    });

    els.saleEntryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      els.saleFormError.classList.add("hidden");

      const cake = getSelectedSaleCake();
      if (!cake) {
        els.saleFormError.textContent = tr("select_cake_err");
        els.saleFormError.classList.remove("hidden");
        return;
      }

      const qty = parseInt(els.saleQtyInput.value, 10);
      const unitPrice = parseFloat(els.saleUnitPriceInput.value);
      const tsVal = els.saleTimestampInput.value;

      if (!Number.isInteger(qty) || qty < 1) {
        els.saleFormError.textContent = tr("qty_err");
        els.saleFormError.classList.remove("hidden");
        return;
      }
      if (!Number.isFinite(unitPrice) || unitPrice < 0) {
        els.saleFormError.textContent = tr("price_err");
        els.saleFormError.classList.remove("hidden");
        return;
      }

      els.submitSaleBtn.disabled = true;
      els.submitSaleBtn.textContent = tr("logging_sale");

      try {
        const res = await window.PatisserieAPI.createSale({
          cake_id: cake.id,
          quantity: qty,
          unit_price: unitPrice,
          sold_at: tsVal ? new Date(tsVal).toISOString() : undefined,
        });
        els.saleQtyInput.value = 1;
        delete els.saleUnitPriceInput.dataset.customEdited;
        await refreshAll(state.period);
        showToast(tr("toast_logged_sale", { qty, name: cake.name }), res.sale.id);
      } catch (err) {
        els.saleFormError.textContent = err.message;
        els.saleFormError.classList.remove("hidden");
      } finally {
        els.submitSaleBtn.disabled = false;
        updateSalePreview();
      }
    });

    async function handleDeleteSale(saleId) {
      try {
        await window.PatisserieAPI.deleteSale(saleId);
        els.toastBar.classList.add("hidden");
        await refreshAll(state.period);
        showToast(tr("toast_sale_undone"));
      } catch (err) {
        showToast(err.message);
      }
    }

    els.toastUndoBtn.addEventListener("click", () => {
      if (state.lastUndoSaleId) handleDeleteSale(state.lastUndoSaleId);
    });

    [els.todaySalesFeed, els.historySalesFeed].forEach((feed) => {
      feed.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-delete-sale]");
        if (!btn) return;
        handleDeleteSale(btn.dataset.deleteSale);
      });
    });

    els.prepList.addEventListener("click", async (e) => {
      const btn = e.target.closest("button[data-prep-id]");
      if (!btn) return;
      const cake = state.cakes.find((c) => c.id === btn.dataset.prepId);
      if (!cake) return;
      const addQty = parseInt(btn.dataset.add || "1", 10);
      btn.disabled = true;
      try {
        await window.PatisserieAPI.updateCake(cake.id, { stock_qty: cake.stock_qty + addQty });
        await refreshAll(state.period);
        showToast(tr("toast_added_qty", { qty: addQty, name: cake.name }));
      } catch (err) {
        showToast(err.message);
      } finally {
        btn.disabled = false;
      }
    });

    els.periodSwitcher.addEventListener("click", async (e) => {
      const btn = e.target.closest(".period-btn");
      if (!btn) return;
      const period = btn.dataset.period;
      if (period === state.period) return;
      state.period = period;
      els.periodSwitcher.querySelectorAll(".period-btn").forEach((p) => {
        p.classList.toggle("active", p === btn);
      });
      await refreshDashboardOnly(period);
    });

    els.cakeChartMetricToggle.addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-toggle-btn");
      if (!btn) return;
      state.cakeChartMetric = btn.dataset.metric;
      els.cakeChartMetricToggle.querySelectorAll(".mini-toggle-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderAnalytics();
    });

    els.openSettingsBtn.addEventListener("click", openSettingsModal);
    els.todaySettingsBtn.addEventListener("click", openSettingsModal);
    els.closeSettingsModalBtn.addEventListener("click", closeSettingsModal);
    els.settingsModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.settingsModalBackdrop) closeSettingsModal();
    });

    els.settingsForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      els.settingsFormError.classList.add("hidden");
      els.saveSettingsBtn.disabled = true;
      els.saveSettingsBtn.textContent = tr("saving");

      try {
        const nextLang = els.settingLanguage.value;
        const nextTheme = els.settingTheme.value;
        await window.PatisserieAPI.updateSettings({
          shop_name: els.settingShopName.value.trim() || "Crumb & Cream",
          language: nextLang,
          theme: nextTheme,
          currency: els.settingCurrency.value,
          low_stock_threshold: els.settingLowStock.value,
          daily_target_revenue: els.settingDailyGoal.value,
        });
        state.language = nextLang;
        state.theme = nextTheme;
        closeSettingsModal();
        await refreshAll(state.period);
        showToast(tr("toast_settings_saved"));
      } catch (err) {
        els.settingsFormError.textContent = err.message;
        els.settingsFormError.classList.remove("hidden");
      } finally {
        els.saveSettingsBtn.disabled = false;
        els.saveSettingsBtn.textContent = tr("save_settings");
      }
    });
  }

  function init() {
    applyTheme(state.theme);
    applyLanguage(state.language);
    updateClock();
    setInterval(updateClock, 20000);
    els.saleTimestampInput.value = toLocalDatetimeInputValue(new Date());
    bindEvents();
    renderCatalogSkeletons();
    refreshAll(state.period);
  }

  init();
})();
