/**
 * English (en) & Marathi (mr) localization for Crumb & Cream.
 */
window.PatisserieI18n = (() => {
  const STRINGS = {
    en: {
      subtitle_sqlite: "Owner Studio • Live Ledger",
      subtitle_supabase: "Owner Studio • Supabase Live",
      reset_btn: "Reset",
      db_offline: "Database Offline",
      db_unconfigured: "Database Unconfigured / Offline",
      retry: "Retry",

      // Nav
      nav_catalog: "Catalog",
      nav_sales: "Log Sale",
      nav_today: "Today",
      nav_analytics: "Analytics",

      // Catalog
      menu_title: "Patisserie Menu",
      loading_catalog: "Loading bakery catalog...",
      add_cake: "+ Add Cake",
      search_placeholder: "Search cakes, flavors, pastries...",
      filter_all: "All",
      filter_cakes: "Cakes",
      filter_pastries: "Pastries",
      filter_cupcakes: "Cupcakes",
      filter_custom: "Custom",
      filter_low_stock: "Low Stock",
      catalog_count: "{total} items in bakery catalog ({active} active)",
      no_cakes_match: 'No cakes match "{q}".',
      edit: "Edit",
      cost: "Cost",
      left: "left",
      out_of_stock: "Out of stock",
      paused: "Paused",
      freshly_baked_desc: "Freshly baked patisserie item",
      tap_restock_title: "Tap to add +1 freshly baked stock",

      // Log Sale
      quick_sale_title: "Quick Sale Entry",
      quick_sale_sub: "Log counter orders & update stock live",
      select_item: "Select Cake / Bakery Item",
      tap_item: "Tap an item",
      no_items: "No items",
      add_cake_first: "Add a cake in Catalog first to log sales.",
      in_stock: "in stock",
      quantity: "Quantity",
      unit_price: "Unit Price",
      unit_cost: "Unit cost",
      sale_timestamp: "Sale Timestamp",
      set_now: "Set Now",
      slot_now: "Now",
      revenue: "Revenue",
      net_profit: "Net Profit",
      log_sale_btn: "Log Sale",
      logging_sale: "Logging Sale...",
      today_sales_log: "Today's Sales Log",
      entry_one: "entry",
      entry_many: "entries",
      no_sales_period: "No sales logged in this period yet.",
      undo: "Undo",
      select_cake_err: "Please select a cake first.",
      qty_err: "Quantity must be at least 1.",
      price_err: "Please enter a valid sale price.",

      // Today
      eod_summary: "End-of-Day Summary",
      settings: "Settings",
      today_net_pnl: "Today's Net Profit / Loss",
      margin: "margin",
      prod_cost: "Prod. Cost",
      sold: "Sold",
      pcs: "pcs",
      daily_goal: "Daily Revenue Goal",
      top_selling: "Top Selling",
      highest_profit: "Highest Profit",
      no_sales_today: "No sales today",
      sold_label: "sold",
      smart_insights: "Smart Bakery Insights",
      auto_updated: "Auto-updated",
      no_insights: "Log a few sales to unlock smart patisserie recommendations.",
      daily_prep_title: "Daily Prep & Low Stock",
      alert_one: "alert",
      alert_many: "alerts",
      all_well_stocked: "All cakes are well stocked above {t} units!",
      only_left: "Only {n} left",
      baked_plus_5: "+5 Baked",

      // Analytics
      analytics_title: "Bakery Analytics",
      analytics_sub: "Performance, peak hours & ledger",
      period_daily: "Daily",
      period_weekly: "Weekly",
      period_monthly: "Monthly",
      total_revenue: "Total Revenue",
      total_cost: "Total Cost",
      most_sold: "Most Sold",
      trend_title: "Profit & Revenue Trend",
      trend_daily: "Today by hour",
      trend_weekly: "Last 7 days",
      trend_monthly: "Last 30 days",
      legend_rev: "Rev",
      legend_profit: "Profit",
      cake_vs_cake: "Cake vs. Cake",
      compare_sub: "Compare winners & margins",
      units: "Units",
      peak_hours_title: "Peak Rush Hours",
      peak_hours_sub: "Units sold by time of day",
      peak_prefix: "Peak",
      no_peak: "No peak yet",
      sales_history: "Sales History",
      records: "records",
      no_trend_data: "No sales trend data in this period.",
      no_cake_sales: "No cake sales logged for this period yet.",
      no_hourly_sales: "No hourly sales recorded yet.",

      // Cake Modal
      add_new_cake: "Add New Cake",
      edit_bakery_item: "Edit Bakery Item",
      upload_photo: "Upload Photo",
      uploading: "Uploading...",
      uploaded: "Uploaded!",
      paste_url: "Or paste image URL...",
      item_name_req: "Item Name *",
      category: "Category",
      stock_qty: "Stock Qty",
      selling_price_req: "Selling Price",
      cost_unit_req: "Cost / Unit",
      est_profit: "Estimated Profit",
      short_desc: "Short Description",
      desc_placeholder: "Flavor notes, frosting, weight...",
      available_toggle: "Available on Menu",
      delete_btn: "Delete",
      save_item: "Save Item",
      saving: "Saving...",
      name_err: "Please enter an item name.",
      selling_price_err: "Selling price must be greater than 0.",
      cost_err: "Cost per unit cannot be negative.",
      stock_err: "Stock quantity must be 0 or higher.",

      // Settings Modal
      settings_title: "Bakery Settings & DB",
      active_db: "Active Database",
      image_storage: "Image Storage",
      bakery_name: "Bakery Name",
      currency: "Currency",
      low_stock_alert: "Low-Stock Alert ≤",
      language_label: "Language",
      theme_label: "Appearance",
      theme_light: "Cream Light",
      theme_dark: "Cocoa Dark",
      save_settings: "Save Settings",
      db_connected_note: "Connected ({db}). All cakes & sales persist across refreshes.",
      db_offline_note: "Database currently offline or unconfigured.",

      // Confirmations & Toasts
      confirm_reset: "Reset catalog and sales to the sample patisserie ledger?",
      confirm_delete_cake: "Delete this item and its linked sales from the database?",
      toast_demo_restored: "Sample patisserie ledger restored",
      toast_baked_one: "+1 baked for {name}",
      toast_updated: "Updated {name}",
      toast_added: "Added {name} to catalog",
      toast_deleted: "Item deleted",
      toast_logged_sale: "Logged {qty}× {name}",
      toast_sale_undone: "Sale undone & stock restored",
      toast_added_qty: "Added +{qty} to {name}",
      toast_settings_saved: "Settings saved to database",
      toast_lang_mr: "मराठी भाषा निवडली",
      toast_lang_en: "Switched to English",
      toast_theme_dark: "Dark Cocoa mode enabled",
      toast_theme_light: "Warm Cream mode enabled",
    },
    mr: {
      subtitle_sqlite: "ओनर स्टुडिओ • लाईव्ह लेजर",
      subtitle_supabase: "ओनर स्टुडिओ • सुपाबेस लाईव्ह",
      reset_btn: "रीसेट",
      db_offline: "डेटाबेस ऑफलाइन",
      db_unconfigured: "डेटाबेस कॉन्फिगर नाही / ऑफलाइन",
      retry: "पुन्हा प्रयत्न",

      // Nav
      nav_catalog: "मेनू",
      nav_sales: "विक्री नोंद",
      nav_today: "आजचा हिशोब",
      nav_analytics: "विश्लेषण",

      // Catalog
      menu_title: "बेकरी मेनू",
      loading_catalog: "बेकरी मेनू लोड होत आहे...",
      add_cake: "+ नवीन केक",
      search_placeholder: "केक, फ्लेवर्स, पेस्ट्री शोधा...",
      filter_all: "सर्व",
      filter_cakes: "केक",
      filter_pastries: "पेस्ट्री",
      filter_cupcakes: "कपकेक",
      filter_custom: "कस्टम",
      filter_low_stock: "कमी साठा",
      catalog_count: "मेनूमध्ये {total} पदार्थ ({active} उपलब्ध)",
      no_cakes_match: '"{q}" साठी कोणताही केक सापडला नाही.',
      edit: "बदला",
      cost: "खर्च",
      left: "शिल्लक",
      out_of_stock: "साठा संपला",
      paused: "थांबवले",
      freshly_baked_desc: "ताजे बेक केलेले बेकरी पदार्थ",
      tap_restock_title: "+१ तयार साठा वाढवण्यासाठी टॅप करा",

      // Log Sale
      quick_sale_title: "झटपट विक्री नोंद",
      quick_sale_sub: "काउंटर ऑर्डर नोंदवा आणि साठा अपडेट करा",
      select_item: "केक / बेकरी पदार्थ निवडा",
      tap_item: "पदार्थ निवडा",
      no_items: "पदार्थ नाहीत",
      add_cake_first: "विक्री नोंदवण्यासाठी आधी मेनूमध्ये केक जोडा.",
      in_stock: "शिल्लक",
      quantity: "प्रमाण",
      unit_price: "दर",
      unit_cost: "प्रति नग खर्च",
      sale_timestamp: "विक्रीची वेळ",
      set_now: "आत्ताची वेळ",
      slot_now: "आत्ता",
      revenue: "उत्पन्न",
      net_profit: "निव्वळ नफा",
      log_sale_btn: "विक्री नोंदवा",
      logging_sale: "नोंद होत आहे...",
      today_sales_log: "आजच्या विक्रीची नोंद",
      entry_one: "नोंद",
      entry_many: "नोंदी",
      no_sales_period: "या कालावधीत अद्याप विक्री नोंदलेली नाही.",
      undo: "मागे घ्या",
      select_cake_err: "कृपया आधी एक केक निवडा.",
      qty_err: "प्रमाण किमान १ असावे.",
      price_err: "कृपया योग्य विक्री किंमत टाका.",

      // Today
      eod_summary: "आजचा संपूर्ण हिशोब",
      settings: "सेटिंग्ज",
      today_net_pnl: "आजचा निव्वळ नफा / तोटा",
      margin: "नफा",
      prod_cost: "उत्पादन खर्च",
      sold: "विक्री",
      pcs: "नग",
      daily_goal: "दैनिक उत्पन्न लक्ष्य",
      top_selling: "सर्वाधिक विक्री",
      highest_profit: "सर्वाधिक नफा",
      no_sales_today: "आज विक्री नाही",
      sold_label: "विकले",
      smart_insights: "स्मार्ट बेकरी सल्ला",
      auto_updated: "स्वयंचलित",
      no_insights: "स्मार्ट सल्ला मिळवण्यासाठी काही विक्री नोंदी करा.",
      daily_prep_title: "दैनिक तयारी व कमी साठा",
      alert_one: "सूचना",
      alert_many: "सूचना",
      all_well_stocked: "सर्व पदार्थांचा साठा {t} पेक्षा जास्त आहे!",
      only_left: "फक्त {n} शिल्लक",
      baked_plus_5: "+५ तयार",

      // Analytics
      analytics_title: "बेकरी विश्लेषण",
      analytics_sub: "कामगिरी, गर्दीची वेळ आणि नोंदी",
      period_daily: "दैनिक",
      period_weekly: "साप्ताहिक",
      period_monthly: "मासिक",
      total_revenue: "एकूण उत्पन्न",
      total_cost: "एकूण खर्च",
      most_sold: "सर्वाधिक विक्री",
      trend_title: "नफा व उत्पन्न कल",
      trend_daily: "आज तासानुसार",
      trend_weekly: "मागील ७ दिवस",
      trend_monthly: "मागील ३० दिवस",
      legend_rev: "उत्पन्न",
      legend_profit: "नफा",
      cake_vs_cake: "केक तुलना",
      compare_sub: "सर्वाधिक नफा व विक्री तुलना",
      units: "नग",
      peak_hours_title: "गर्दीचे तास",
      peak_hours_sub: "वेळेनुसार विक्रीचे नग",
      peak_prefix: "गर्दी",
      no_peak: "डेटा नाही",
      sales_history: "विक्री इतिहास",
      records: "नोंदी",
      no_trend_data: "या कालावधीत कल डेटा उपलब्ध नाही.",
      no_cake_sales: "या कालावधीत अद्याप विक्री नोंदलेली नाही.",
      no_hourly_sales: "तासानुसार विक्री नोंदलेली नाही.",

      // Cake Modal
      add_new_cake: "नवीन केक जोडा",
      edit_bakery_item: "पदार्थ संपादित करा",
      upload_photo: "फोटो अपलोड करा",
      uploading: "अपलोड होत आहे...",
      uploaded: "अपलोड झाले!",
      paste_url: "किंवा फोटोची URL पेस्ट करा...",
      item_name_req: "पदार्थाचे नाव *",
      category: "प्रकार",
      stock_qty: "साठा प्रमाण",
      selling_price_req: "विक्री किंमत",
      cost_unit_req: "प्रति नग खर्च",
      est_profit: "अंदाजित नफा",
      short_desc: "थोडक्यात माहिती",
      desc_placeholder: "चव, आयसिंग, वजन इ...",
      available_toggle: "मेनूमध्ये उपलब्ध",
      delete_btn: "हटवा",
      save_item: "जतन करा",
      saving: "जतन होत आहे...",
      name_err: "कृपया पदार्थाचे नाव टाका.",
      selling_price_err: "विक्री किंमत ० पेक्षा जास्त असावी.",
      cost_err: "खर्च शून्यापेक्षा कमी असू शकत नाही.",
      stock_err: "साठा प्रमाण ० किंवा जास्त असावे.",

      // Settings Modal
      settings_title: "बेकरी सेटिंग्ज व डेटाबेस",
      active_db: "सक्रिय डेटाबेस",
      image_storage: "फोटो स्टोरेज",
      bakery_name: "बेकरीचे नाव",
      currency: "चलन",
      low_stock_alert: "कमी साठा सूचना ≤",
      language_label: "भाषा",
      theme_label: "थीम (रंग)",
      theme_light: "वॉर्म क्रीम (लाईट)",
      theme_dark: "डार्क कोको (डार्क)",
      save_settings: "सेटिंग्ज जतन करा",
      db_connected_note: "कनेक्टेड ({db}). सर्व केक व विक्री डेटा सुरक्षित जतन होतो.",
      db_offline_note: "डेटाबेस सध्या ऑफलाइन किंवा कॉन्फिगर केलेला नाही.",

      // Confirmations & Toasts
      confirm_reset: "सॅम्पल बेकरी मेनू आणि विक्री नोंदी पुन्हा रीसेट करायच्या का?",
      confirm_delete_cake: "हा पदार्थ आणि त्याच्या विक्री नोंदी डेटाबेसमधून हटवायच्या का?",
      toast_demo_restored: "सॅम्पल बेकरी डेटा पुन्हा लोड झाला",
      toast_baked_one: "{name} साठी +१ साठा वाढवला",
      toast_updated: "{name} अपडेट केले",
      toast_added: "{name} मेनूमध्ये जोडले",
      toast_deleted: "पदार्थ हटवला",
      toast_logged_sale: "{qty}× {name} विक्री नोंदवली",
      toast_sale_undone: "विक्री रद्द केली व साठा परत केला",
      toast_added_qty: "{name} मध्ये +{qty} साठा वाढवला",
      toast_settings_saved: "सेटिंग्ज डेटाबेसमध्ये जतन झाल्या",
      toast_lang_mr: "मराठी भाषा सुरू केली",
      toast_lang_en: "Switched to English",
      toast_theme_dark: "डार्क कोको मोड सुरू झाला",
      toast_theme_light: "वॉर्म क्रीम मोड सुरू झाला",
    },
  };

  const CATEGORY_MR = {
    Cakes: "केक",
    Pastries: "पेस्ट्री",
    Cupcakes: "कपकेक",
    Custom: "कस्टम",
    "Low Stock": "कमी साठा",
    All: "सर्व",
  };

  function t(lang, key, vars = {}) {
    const dict = STRINGS[lang] || STRINGS.en;
    let template = dict[key] || STRINGS.en[key] || key;
    Object.keys(vars).forEach((k) => {
      template = template.replaceAll(`{${k}}`, String(vars[k]));
    });
    return template;
  }

  function catLabel(lang, category) {
    if (lang === "mr" && CATEGORY_MR[category]) return CATEGORY_MR[category];
    return category;
  }

  function formatRecommendation(lang, rec) {
    if (lang !== "mr" || !rec.meta) {
      return { title: rec.title, detail: rec.detail };
    }
    const m = rec.meta;
    switch (rec.type) {
      case "stock_alert":
        if (m.out_of_stock) {
          return {
            title: `साठा संपला: ${m.names}`,
            detail: "त्वरित नवीन बॅच बेक करा किंवा तयार होईपर्यंत मेनूमधून तात्पुरते बंद करा.",
          };
        }
        return {
          title: `कमी साठा सूचना: ${m.name} (${m.stock_qty} शिल्लक)`,
          detail: `${m.threshold}-नग मर्यादेपेक्षा कमी साठा आहे. लवकरच नवीन बॅच तयार करा.`,
        };
      case "bake_more":
        return {
          title: `${m.name} जास्त प्रमाणात बेक करा`,
          detail: `${m.margin_pct}% उत्तम नफा आणि या आठवड्यात ${m.sold_7d} विक्री—गर्दीच्या वेळेपूर्वी जादा तयारी ठेवा.`,
        };
      case "margin_alert":
        return {
          title: `${m.name} वर कमी नफा (${m.margin_pct}%)`,
          detail: "साहित्याचा खर्च जास्त आहे. विक्री किंमत वाढवण्याचा किंवा खर्च कमी करण्याचा विचार करा.",
        };
      case "slow_mover":
        return {
          title: `कमी मागणी: ${m.name} (७ दिवसांत ${m.sold_7d} विक्री)`,
          detail: "दुपारच्या कॉफी कॉम्बोसोबत ऑफर करा किंवा नासाडी टाळण्यासाठी लहान बॅच बेक करा.",
        };
      case "peak_hours":
        return {
          title: `सर्वाधिक गर्दी: ${m.start} – ${m.end}`,
          detail: `या सर्वात व्यस्त तासात ${m.units} नग विकले गेले. ३० मिनिटे आधी ताजे ट्रे तयार ठेवा.`,
        };
      default:
        return { title: rec.title, detail: rec.detail };
    }
  }

  return {
    t,
    catLabel,
    formatRecommendation,
  };
})();
