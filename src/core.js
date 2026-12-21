(function () {
  const { destinations, routes } = window.XINGJI_DATA;
  const STORAGE_KEY = "xingji.favorites.v1";
  const currentMonth = new Date().getMonth() + 1;
  const regions = [...new Set(destinations.map((item) => item.region))];
  const themes = ["周末", "山水", "人文", "美食", "慢旅行", "公路", "户外", "冰雪", "城市"];
  const monthNames = Array.from({ length: 12 }, (_, index) => `${index + 1}月`);
  const dayRanges = [
    { value: "1-3", label: "1–3 天" },
    { value: "4-5", label: "4–5 天" },
    { value: "6-8", label: "6–8 天" },
  ];
  const budgets = [
    { value: "0-2000", label: "2,000 元以内" },
    { value: "2000-4000", label: "2,000–4,000 元" },
    { value: "4000-7000", label: "4,000–7,000 元" },
    { value: "7000-99999", label: "7,000 元以上" },
  ];
  let favorites = loadFavorites();
  const listeners = [];

  function loadFavorites() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        destinations: Array.isArray(saved.destinations) ? saved.destinations : [],
        routes: Array.isArray(saved.routes) ? saved.routes : [],
      };
    } catch (_error) {
      return { destinations: [], routes: [] };
    }
  }

  function persistFavorites() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (_error) {
      emit("toast", "浏览器未允许本地保存，本次收藏仅在当前页面有效");
    }
  }

  function subscribe(name, handler) {
    listeners.push({ name, handler });
  }

  function emit(name, payload) {
    listeners.filter((item) => item.name === name).forEach((item) => item.handler(payload));
  }

  function favoriteCount() {
    return favorites.destinations.length + favorites.routes.length;
  }

  function isFavorite(type, id) {
    return favorites[type].includes(id);
  }

  function toggleFavorite(type, id) {
    const collection = favorites[type];
    const index = collection.indexOf(id);
    if (index >= 0) collection.splice(index, 1);
    else collection.push(id);
    persistFavorites();
    emit("toast", index >= 0 ? "已从收藏中移除" : "已收藏，之后可以从「收藏」找到");
    emit("render");
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function money(value) {
    return new Intl.NumberFormat("zh-CN").format(value);
  }

  function monthText(months) {
    return [...months].sort((a, b) => a - b).join("、") + " 月";
  }

  function destinationFor(route) {
    return destinations.find((item) => item.id === route.destinationId);
  }

  function routesForDestination(id) {
    return routes.filter((route) => route.destinationId === id);
  }

  function icon(name, className = "") {
    const paths = {
      arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
      bookmark: '<path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-3.8L6 21Z"/>',
      check: '<path d="m5 12 4.5 4.5L19 6.5"/>',
      calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4m8-4v4M3 10h18"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
      filter: '<path d="M4 6h16M7 12h10m-7 6h4"/>',
      pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
      route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h3a3 3 0 0 0 3-3v-6a3 3 0 0 1 3-3"/>',
      search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
      share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.3 10.8 7.4-4.5m-7.4 6.9 7.4 4.5"/>',
      wallet: '<path d="M4 6.5h14a2 2 0 0 1 2 2V19H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v2.5"/><path d="M15 11h5v5h-5a2.5 2.5 0 0 1 0-5Z"/>',
    };
    return `<svg class="icon ${className}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name] || ""}</svg>`;
  }

  function parseRoute() {
    const raw = location.hash.replace(/^#/, "") || "/";
    const [pathname, query = ""] = raw.split("?");
    return { pathname: pathname || "/", query: new URLSearchParams(query) };
  }

  function makeHref(pathname, values = {}) {
    const params = new URLSearchParams();
    Object.entries(values).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        if (value.length) params.set(key, value.join(","));
      } else if (value !== undefined && value !== null && value !== "") {
        params.set(key, value);
      }
    });
    const query = params.toString();
    return `#${pathname}${query ? `?${query}` : ""}`;
  }

  function navigate(pathname, values) {
    const target = makeHref(pathname, values);
    if (location.hash === target) emit("render");
    else location.hash = target;
  }

  function saveButton(type, id, compact = false) {
    const active = isFavorite(type, id);
    return `<button class="save-button ${active ? "is-saved" : ""} ${compact ? "save-button--compact" : ""}" type="button" data-favorite data-type="${type}" data-id="${id}" aria-pressed="${active}" aria-label="${active ? "取消收藏" : "收藏"}">${icon(active ? "check" : "bookmark")}${compact ? "" : `<span>${active ? "已收藏" : "收藏"}</span>`}</button>`;
  }

  function siteHeader(pathname) {
    const links = [["/", "首页"], ["/discover", "发现路线"], ["/saved", "我的收藏"]];
    document.getElementById("site-header").innerHTML = `<div class="shell header-inner">
      <a class="brand" href="#/" aria-label="行迹首页"><span class="brand-mark"><span></span></span><span>行迹<small>XINGJI</small></span></a>
      <nav class="main-nav" aria-label="主导航">
        ${links.map(([path, label]) => {
          const active = pathname === path || (path === "/discover" && pathname.startsWith("/destination"));
          return `<a href="#${path}" class="${active ? "is-active" : ""}" ${active ? 'aria-current="page"' : ""}>${label}</a>`;
        }).join("")}
      </nav>
      <a class="header-favorite" href="#/saved" aria-label="查看收藏，共 ${favoriteCount()} 项">${icon("bookmark")}<span>收藏</span><b>${favoriteCount()}</b></a>
    </div>`;
  }

  function siteFooter() {
    document.getElementById("site-footer").innerHTML = `<div class="shell footer-inner">
      <div><a class="brand brand--footer" href="#/"><span class="brand-mark"><span></span></span><span>行迹<small>XINGJI</small></span></a><p>找到此刻适合出发的地方。</p></div>
      <div class="footer-note"><strong>关于本站</strong><p>这是一个静态旅行指南演示。路线、费用与出行信息均为示例，请在出发前向官方渠道核实。</p></div>
      <div class="footer-note"><strong>本地优先</strong><p>收藏保存在当前浏览器中，不需要注册。目的地画面为站点原创矢量插画。</p></div>
      <p class="footer-copy">© 2026 行迹 · 把时间交给对的地方</p>
    </div>`;
  }

  window.XJ = {
    destinations, routes, currentMonth, regions, themes, monthNames, dayRanges, budgets,
    subscribe, emit, favoriteCount, isFavorite, toggleFavorite, esc, money, monthText,
    destinationFor, routesForDestination, icon, parseRoute, makeHref, navigate, saveButton,
    siteHeader, siteFooter, get favorites() { return favorites; },
  };
})();
