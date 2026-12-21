(function () {
  const {
    destinations, routes, currentMonth, regions, themes, monthNames, dayRanges, budgets,
    esc, money, monthText, destinationFor, routesForDestination, icon, saveButton, makeHref,
  } = window.XJ;

  function destinationCard(destination, index = 0) {
    return `<article class="destination-card reveal" style="--delay:${index * 45}ms">
      <div class="card-art">${window.sceneArt(destination.scene, destination.name + "风景插画")}<span class="art-badge">${esc(destination.region)} · ${esc(destination.province)}</span>${saveButton("destinations", destination.id, true)}</div>
      <div class="card-body"><a href="#/destination/${destination.id}" class="card-title-link"><span class="eyebrow">${esc(destination.tagline)}</span><h3>${esc(destination.name)}</h3></a><p>${esc(destination.summary)}</p><div class="card-foot"><span>${icon("calendar")}${monthText(destination.months)}</span><a href="#/destination/${destination.id}" aria-label="查看${esc(destination.name)}指南">查看指南 ${icon("arrow")}</a></div></div>
    </article>`;
  }

  function routeCard(route, index = 0) {
    const destination = destinationFor(route);
    return `<article class="route-card reveal" style="--delay:${index * 40}ms">
      <a class="route-card-art" href="#/routes/${route.id}" aria-label="查看${esc(route.title)}">${window.sceneArt(destination.scene, route.title)}<span class="route-no">${String(index + 1).padStart(2, "0")}</span><span class="route-label">${esc(route.label)}</span></a>
      <div class="route-card-body">
        <div class="route-card-top"><span class="eyebrow">${esc(destination.name)} · ${esc(route.pace)}节奏</span>${saveButton("routes", route.id, true)}</div>
        <a class="route-card-title" href="#/routes/${route.id}"><h3>${esc(route.title)}</h3></a>
        <p>${esc(route.summary)}</p>
        <div class="meta-row"><span>${icon("calendar")}${route.days} 天</span><span>${icon("wallet")}¥${money(route.budgetRange[0])} 起</span><span>${route.themes.slice(0, 2).map((theme) => `<i>${esc(theme)}</i>`).join("")}</span></div>
      </div>
    </article>`;
  }

  function monthToSeason(month) {
    if ([3, 4, 5].includes(month)) return "春日";
    if ([6, 7, 8].includes(month)) return "夏日";
    if ([9, 10, 11].includes(month)) return "秋日";
    return "冬日";
  }

  function homePage() {
    const seasonalDestinations = destinations.filter((item) => item.months.includes(currentMonth));
    const seasonalRoutes = routes.filter((route) => route.month.includes(currentMonth));
    const featuredDestinations = (seasonalDestinations.length ? seasonalDestinations : destinations).slice(0, 4);
    const featuredRoutes = (seasonalRoutes.length ? seasonalRoutes : routes).slice(0, 3);
    return {
      title: "行迹 · 找到此刻该去的地方",
      html: `<section class="hero">
        <div class="hero-grid shell">
          <div class="hero-copy">
            <div class="hero-kicker"><span class="pulse-dot"></span>${monthToSeason(currentMonth)}出发灵感 · ${currentMonth} 月</div>
            <h1>把假期，交给<br><em>对的地方。</em></h1>
            <p class="hero-lead">不必收藏一百篇攻略。告诉我们你有几天、想去哪里，再把一条合适的路线慢慢看完。</p>
            <form class="search-box" data-search-form role="search">
              <label class="search-main"><span class="sr-only">搜索目的地、主题或路线</span>${icon("search")}<input name="q" type="search" placeholder="想去哪里？试试「看雪」或「周末」" autocomplete="off"></label>
              <label><span>出发月份</span><select name="month"><option value="">任意时间</option>${monthNames.map((name, i) => `<option value="${i + 1}" ${i + 1 === currentMonth ? "selected" : ""}>${name}</option>`).join("")}</select></label>
              <label><span>行程天数</span><select name="days"><option value="">时间不限</option>${dayRanges.map((item) => `<option value="${item.value}">${item.label}</option>`).join("")}</select></label>
              <button class="button button--primary search-submit" type="submit">开始找路线 ${icon("arrow")}</button>
            </form>
            <div class="hero-proof"><div><strong>${destinations.length}</strong><span>目的地</span></div><div><strong>${routes.length}</strong><span>完整路线</span></div><div><strong>0</strong><span>订阅与广告</span></div><p>所有路线按季节、时长与预算整理</p></div>
          </div>
          <div class="map-card" aria-label="中国区域探索示意图">
            <div class="map-card-head"><div><span class="eyebrow">EXPLORE THE MAP</span><h2>从地图挑一个方向</h2></div><span class="compass">${icon("compass")}</span></div>
            <div class="china-map">
              <svg viewBox="0 0 500 380" aria-hidden="true"><path class="map-land" d="M80 108 136 58l71 5 42-29 78 30 62-8 44 61-20 33 31 34-36 44 5 52-43 48-67 6-35-28-35 29-56-37-60-5-39-54 28-35-28-42Z"/><path class="map-route-line" d="M111 72C177 142 233 163 303 129S392 124 399 226"/><path class="map-route-line map-route-line--two" d="M151 283c68-56 133-66 220 12"/></svg>
              ${destinations.map((item, index) => `<a href="#/destination/${item.id}" class="map-pin" style="left:${item.x}%;top:${item.y}%" aria-label="探索${esc(item.name)}"><span>${String(index + 1).padStart(2, "0")}</span><i></i><b>${esc(item.name)}</b></a>`).join("")}
              <span class="map-compass-n">N</span><span class="map-caption">区域探索图 · 点击坐标查看目的地</span>
            </div>
            <div class="map-card-foot"><span>${icon("pin")} 精选 ${destinations.length} 处国内目的地</span><a href="#/discover">查看全部路线 ${icon("arrow")}</a></div>
          </div>
        </div>
        <div class="month-rail shell" aria-label="按月份探索">
          <span class="month-rail-label">按月份出发</span>
          ${monthNames.map((name, index) => `<a href="${makeHref("/discover", { month: index + 1 })}" class="${index + 1 === currentMonth ? "is-current" : ""}">${name}${index + 1 === currentMonth ? "<i>本月</i>" : ""}</a>`).join("")}
        </div>
      </section>
      <section class="section shell">
        <div class="section-heading"><div><span class="eyebrow">GO NOW · ${currentMonth} 月</span><h2>这个月，适合去这里</h2><p>从适合当前月份的目的地里，挑一处开始做计划。</p></div><a class="text-link" href="${makeHref("/discover", { month: currentMonth })}">查看 ${currentMonth} 月全部灵感 ${icon("arrow")}</a></div>
        <div class="destination-grid">${featuredDestinations.map(destinationCard).join("")}</div>
      </section>
      <section class="section section--tinted"><div class="shell">
        <div class="section-heading"><div><span class="eyebrow">READY-TO-GO ROUTES</span><h2>路线已经排好，只差出发</h2><p>每一天怎么走、预算花在哪里，都写在一页里。</p></div><a class="text-link" href="#/discover">浏览全部路线 ${icon("arrow")}</a></div>
        <div class="route-grid">${featuredRoutes.map(routeCard).join("")}</div>
      </div></section>
      <section class="section shell"><div class="planner-banner"><div><span class="eyebrow">A SMALL TRAVEL TOOL</span><h2>不追热门，先找合适的。</h2><p>告诉我们你有几天、预算多少、想看什么。筛选条件会写进网址，方便保存或分享。</p><a class="button button--light" href="#/discover">定一个旅行条件 ${icon("arrow")}</a></div><div class="planner-visual" aria-hidden="true"><div class="planner-line"></div><div class="planner-stop"><b>01</b><span>选时间</span></div><div class="planner-stop"><b>02</b><span>定预算</span></div><div class="planner-stop"><b>03</b><span>看行程</span></div><div class="planner-stamp">出发<br><strong>可期</strong></div></div></div></section>`,
    };
  }

  function getFilterState(query) {
    const split = (name) => (query.get(name) || "").split(",").filter(Boolean);
    return {
      q: (query.get("q") || "").trim(),
      regions: split("region").filter((item) => regions.includes(item)),
      themes: split("theme").filter((item) => themes.includes(item)),
      month: Number(query.get("month")) || "",
      days: dayRanges.some((item) => item.value === query.get("days")) ? query.get("days") : "",
      budget: budgets.some((item) => item.value === query.get("budget")) ? query.get("budget") : "",
      sort: ["recommended", "days", "budget"].includes(query.get("sort")) ? query.get("sort") : "recommended",
    };
  }

  function filterRoutes(filters) {
    const keyword = filters.q.toLocaleLowerCase();
    const filtered = routes.filter((route) => {
      const destination = destinationFor(route);
      const haystack = [route.title, route.label, route.summary, route.themes.join(" "), destination.name, destination.province, destination.region, destination.travelMood.join(" ")].join(" ").toLocaleLowerCase();
      const matchesKeyword = !keyword || keyword.split(/\s+/).every((word) => haystack.includes(word));
      const matchesRegions = !filters.regions.length || filters.regions.includes(destination.region);
      const matchesThemes = !filters.themes.length || route.themes.some((item) => filters.themes.includes(item));
      const matchesMonth = !filters.month || route.month.includes(filters.month);
      const dayBounds = filters.days.split("-").map(Number);
      const matchesDays = !filters.days || (route.days >= dayBounds[0] && route.days <= dayBounds[1]);
      const budgetBounds = filters.budget.split("-").map(Number);
      const matchesBudget = !filters.budget || (route.budgetRange[0] <= budgetBounds[1] && route.budgetRange[1] >= budgetBounds[0]);
      return matchesKeyword && matchesRegions && matchesThemes && matchesMonth && matchesDays && matchesBudget;
    });
    if (filters.sort === "days") return [...filtered].sort((a, b) => a.days - b.days);
    if (filters.sort === "budget") return [...filtered].sort((a, b) => a.budgetRange[0] - b.budgetRange[0]);
    return filtered;
  }

  function discoverPage(query) {
    const filters = getFilterState(query);
    const filtered = filterRoutes(filters);
    const activeCount = (filters.q ? 1 : 0) + filters.regions.length + filters.themes.length + (filters.month ? 1 : 0) + (filters.days ? 1 : 0) + (filters.budget ? 1 : 0);
    return {
      title: "发现路线 · 行迹",
      html: `<section class="page-intro page-intro--discover"><div class="shell"><span class="eyebrow">FIND YOUR ROUTE</span><div class="page-intro-row"><h1>找到适合这次假期的路线</h1><p>组合时间、预算与偏好。选得越具体，结果越接近你的旅行。</p></div></div></section>
        <section class="discover shell">
          <button class="mobile-filter-button" type="button" data-filter-open>${icon("filter")} 筛选条件 <b>${activeCount}</b></button>
          <div class="filter-backdrop" data-filter-close></div>
          <aside class="filters" id="filters-panel" aria-label="筛选路线">
            <div class="filter-mobile-head"><strong>筛选路线</strong><button type="button" class="icon-button" data-filter-close aria-label="关闭筛选">${icon("close")}</button></div>
            <form data-filter-form>
              <div class="filter-search"><label for="route-keyword">关键词</label><div class="input-with-icon">${icon("search")}<input id="route-keyword" name="q" type="search" value="${esc(filters.q)}" placeholder="目的地、主题或路线"></div></div>
              <fieldset><legend>旅行地区 <small>可多选</small></legend><div class="choice-grid">${regions.map((item) => `<label class="check-choice"><input type="checkbox" name="region" value="${esc(item)}" ${filters.regions.includes(item) ? "checked" : ""} data-filter-change><span>${esc(item)}</span></label>`).join("")}</div></fieldset>
              <div class="filter-pair"><label><span>出发月份</span><select name="month" data-filter-change><option value="">任意月份</option>${monthNames.map((name, i) => `<option value="${i + 1}" ${filters.month === i + 1 ? "selected" : ""}>${name}</option>`).join("")}</select></label><label><span>行程天数</span><select name="days" data-filter-change><option value="">时间不限</option>${dayRanges.map((item) => `<option value="${item.value}" ${filters.days === item.value ? "selected" : ""}>${item.label}</option>`).join("")}</select></label></div>
              <label class="filter-full"><span>人均预算</span><select name="budget" data-filter-change><option value="">预算不限</option>${budgets.map((item) => `<option value="${item.value}" ${filters.budget === item.value ? "selected" : ""}>${item.label}</option>`).join("")}</select><small>只含当地交通、住宿、餐饮与活动等行程内费用</small></label>
              <fieldset><legend>旅行主题 <small>可多选</small></legend><div class="theme-choices">${themes.map((item) => `<label class="chip-check"><input type="checkbox" name="theme" value="${item}" ${filters.themes.includes(item) ? "checked" : ""} data-filter-change><span>${item}</span></label>`).join("")}</div></fieldset>
              <div class="filter-actions"><button type="submit" class="button button--primary">应用关键词</button><button type="button" class="button button--ghost" data-clear-filters>清空全部</button></div>
            </form>
          </aside>
          <div class="results">
            <div class="results-head"><div><span class="eyebrow">ROUTE RESULTS</span><h2>${filtered.length} 条路线<span>${activeCount ? ` · 已应用 ${activeCount} 项条件` : " · 全部灵感"}</span></h2></div><label class="sort-select"><span>排序</span><select data-sort><option value="recommended" ${filters.sort === "recommended" ? "selected" : ""}>编辑推荐</option><option value="days" ${filters.sort === "days" ? "selected" : ""}>天数从少到多</option><option value="budget" ${filters.sort === "budget" ? "selected" : ""}>预算从低到高</option></select></label></div>
            ${filtered.length ? `<div class="route-grid route-grid--results">${filtered.map(routeCard).join("")}</div>` : `<div class="empty-state"><div class="empty-icon">${icon("route")}</div><h3>这组条件下，暂时没有路线</h3><p>试着去掉一个条件，或减少主题选项。也可以看看所有目的地再做决定。</p><button type="button" class="button button--primary" data-clear-filters>清空筛选条件</button></div>`}
            <div class="disclaimer"><strong>预算说明</strong><p>金额为示例路线的人均区间，不含从居住地往返的大交通，也不代表实时价格。拆分按估算区间整理，实际以出行日期和选择为准。</p></div>
          </div>
        </section>`,
    };
  }

  function savedPage() {
    const favorites = window.XJ.favorites;
    const savedDestinations = destinations.filter((item) => favorites.destinations.includes(item.id));
    const savedRoutes = routes.filter((item) => favorites.routes.includes(item.id));
    const total = savedDestinations.length + savedRoutes.length;
    return {
      title: "我的收藏 · 行迹",
      html: `<section class="page-intro page-intro--saved"><div class="shell"><span class="eyebrow">YOUR TRAVEL SHELF</span><div class="page-intro-row"><h1>我的收藏</h1><p>${total ? `已保存 ${total} 项灵感。它们只保存在这台设备的当前浏览器中。` : "喜欢的路线和目的地，可以先放在这里。"}</p></div></div></section>
        <section class="saved-page shell">${total ? `${savedRoutes.length ? `<div class="section-heading section-heading--compact"><div><span class="eyebrow">ROUTES</span><h2>路线 <span>${savedRoutes.length}</span></h2></div></div><div class="route-grid">${savedRoutes.map(routeCard).join("")}</div>` : ""}${savedDestinations.length ? `<div class="section-heading section-heading--compact saved-dest-heading"><div><span class="eyebrow">DESTINATIONS</span><h2>目的地 <span>${savedDestinations.length}</span></h2></div></div><div class="destination-grid">${savedDestinations.map(destinationCard).join("")}</div>` : ""}` : `<div class="empty-state empty-state--saved"><div class="empty-icon">${icon("bookmark")}</div><h2>收藏夹还是空的</h2><p>在目的地或路线卡片上点一下书签，它们就会出现在这里。</p><div class="empty-actions"><a class="button button--primary" href="#/discover">发现路线 ${icon("arrow")}</a><a class="button button--ghost" href="#/">回到首页</a></div></div>`}</section>`,
    };
  }

  function missingPage(title, description) {
    return {
      title: "页面未找到 · 行迹",
      html: `<section class="missing shell"><span class="eyebrow">OFF THE TRAIL</span><h1>${esc(title)}</h1><p>${esc(description)}</p><div class="empty-actions"><a class="button button--primary" href="#/discover">去发现路线 ${icon("arrow")}</a><a class="button button--ghost" href="#/">回到首页</a></div></section>`,
    };
  }

  window.XJ.pages = Object.assign(window.XJ.pages || {}, {
    destinationCard, routeCard, homePage, discoverPage, savedPage, missingPage, getFilterState, filterRoutes,
  });
})();
