(function () {
  const {
    destinations, routes, esc, money, monthText, destinationFor, routesForDestination,
    icon, saveButton,
  } = window.XJ;
  const { routeCard, missingPage } = window.XJ.pages;

  function highlightCopy(item, index) {
    const generic = [
      "把这里放在清晨或傍晚，光线与人流都会更从容。",
      "不必追求一次走完，给沿途停留和临时发现留些时间。",
      "先了解它背后的故事，再进入现场，看见的层次会更多。",
      "把附近的街巷也一起走走，最好的片段常在主路之外。",
    ];
    return generic[(index + item.length) % generic.length];
  }

  function destinationPage(id) {
    const destination = destinations.find((item) => item.id === id);
    if (!destination) return missingPage("没有找到这个目的地", "它可能已经移动，或者这条链接不完整。");
    const related = routesForDestination(id);
    return {
      title: `${destination.name}旅行指南 · 行迹`,
      html: `<section class="detail-hero detail-hero--destination"><div class="shell"><nav class="breadcrumbs" aria-label="面包屑"><a href="#/">首页</a><span>/</span><a href="#/discover">发现</a><span>/</span><span aria-current="page">${esc(destination.name)}</span></nav><div class="detail-hero-grid"><div class="detail-copy"><span class="eyebrow">${esc(destination.region)} · ${esc(destination.province)}</span><h1>${esc(destination.name)}</h1><p class="detail-tagline">${esc(destination.tagline)}</p><p class="detail-lead">${esc(destination.summary)}</p><div class="detail-actions"><a class="button button--primary" href="#destination-routes">查看 ${related.length} 条路线 ${icon("arrow")}</a>${saveButton("destinations", id)}</div></div><div class="detail-art">${window.sceneArt(destination.scene, destination.name + "风景插画")}<div class="detail-art-tag"><span>适宜出发</span><strong>${monthText(destination.months)}</strong></div></div></div></div></section>
        <section class="detail-body shell"><div class="detail-main"><span class="eyebrow">WHY GO</span><h2>先认识这里，再决定怎么走</h2><p class="large-copy">${esc(destination.intro)}</p><div class="mood-row">${destination.travelMood.map((item) => `<span># ${esc(item)}</span>`).join("")}</div></div><aside class="quick-facts"><div class="fact-title">${icon("compass")}<strong>行前速览</strong></div><dl><div><dt>推荐月份</dt><dd>${monthText(destination.months)}</dd></div><div><dt>旅行节奏</dt><dd>${esc(destination.travelMood.join(" · "))}</dd></div><div><dt>适合主题</dt><dd>${esc(destination.themes.join("、"))}</dd></div></dl></aside></section>
        <section class="section shell"><div class="section-heading"><div><span class="eyebrow">DON'T MISS</span><h2>值得留给这里的时间</h2></div></div><div class="highlight-grid">${destination.highlights.map((item, index) => `<article><span>${String(index + 1).padStart(2, "0")}</span><h3>${esc(item)}</h3><p>${highlightCopy(item, index)}</p></article>`).join("")}</div></section>
        <section class="detail-note-wrap shell"><div class="detail-note"><div class="note-icon">!</div><div><span class="eyebrow">GOOD TO KNOW</span><h2>出发前，记住这一件事</h2><p>${esc(destination.tip)}</p></div></div></section>
        <section class="section section--tinted" id="destination-routes"><div class="shell"><div class="section-heading"><div><span class="eyebrow">ROUTES YOU CAN TAKE</span><h2>从这里开始走</h2><p>路线包含逐日安排、预算拆分与实用提醒。</p></div><a class="text-link" href="#/discover?q=${encodeURIComponent(destination.name)}">筛选更多 ${icon("arrow")}</a></div><div class="route-grid">${related.map(routeCard).join("")}</div></div></section>`,
    };
  }

  function routePage(id) {
    const route = routes.find((item) => item.id === id);
    if (!route) return missingPage("没有找到这条路线", "它可能已经移动，或者这条链接不完整。");
    const destination = destinationFor(route);
    const total = Object.values(route.budget).reduce((sum, item) => sum + item, 0);
    const maxBudget = Math.max(...Object.values(route.budget));
    return {
      title: `${route.title}攻略 · 行迹`,
      html: `<section class="route-detail-hero"><div class="shell"><nav class="breadcrumbs" aria-label="面包屑"><a href="#/">首页</a><span>/</span><a href="#/discover">发现路线</a><span>/</span><span aria-current="page">${esc(route.title)}</span></nav><div class="route-detail-grid"><div class="route-detail-copy"><span class="eyebrow">${esc(route.label)}</span><h1>${esc(route.title)}</h1><p>${esc(route.summary)}</p><div class="detail-actions">${saveButton("routes", id)}<button class="button button--ghost" type="button" data-share>${icon("share")} 复制分享链接</button></div></div><div class="route-detail-art">${window.sceneArt(destination.scene, route.title)}<a href="#/destination/${destination.id}" class="art-location">${icon("pin")} ${esc(destination.name)} · ${esc(destination.province)} ${icon("arrow")}</a></div></div><div class="route-summary-bar"><div><span>行程时长</span><strong>${route.days} 天</strong></div><div><span>建议节奏</span><strong>${esc(route.pace)}</strong></div><div><span>人均预算</span><strong>¥${money(route.budgetRange[0])}–${money(route.budgetRange[1])}</strong></div><div><span>适合月份</span><strong>${monthText(route.month)}</strong></div></div></div></section>
        <section class="route-content shell"><div class="route-main"><div class="content-heading"><span class="eyebrow">DAY BY DAY</span><h2>每天怎么走</h2><p>路线按较少折返的逻辑排列，可以根据到达和离开时间调整首尾两天。</p></div><ol class="day-list">${route.itinerary.map((day, index) => `<li><div class="day-marker"><span>DAY</span><strong>${String(index + 1).padStart(2, "0")}</strong></div><div class="day-card"><div class="day-card-top"><h3>${esc(day.title)}</h3><span>${esc(day.time)}</span></div><p>${esc(day.text)}</p><div class="move-line">${icon("route")}<span>移动方式</span><strong>${esc(day.move)}</strong></div></div></li>`).join("")}</ol>
          <div class="tips-block"><span class="eyebrow">BEFORE YOU GO</span><h2>出发前要留意</h2><div class="tips-grid">${route.tips.map((tip, index) => `<div><b>${String(index + 1).padStart(2, "0")}</b><p>${esc(tip)}</p></div>`).join("")}</div></div>
        </div><aside class="route-sidebar"><div class="budget-card"><span class="eyebrow">BUDGET ESTIMATE</span><h2>钱大致花在哪</h2><p class="budget-total"><small>估算合计</small><strong>¥${money(total)}</strong><span>/ 人</span></p><p class="budget-caption">以下是行程内的演示估算，不含居住地往返大交通。</p><div class="budget-bars">${Object.entries(route.budget).map(([label, amount]) => `<div class="budget-row"><span>${esc(label)}</span><div><i style="width:${Math.round((amount / maxBudget) * 100)}%"></i></div><b>¥${money(amount)}</b></div>`).join("")}</div></div><div class="sidebar-link-card"><div>${window.sceneArt(destination.scene, destination.name)}</div><span class="eyebrow">DESTINATION</span><h3>还想了解${esc(destination.name)}？</h3><p>看看什么时候去、适合留几天，以及当地旅行提示。</p><a href="#/destination/${destination.id}">打开${esc(destination.name)}指南 ${icon("arrow")}</a></div></aside></section>`,
    };
  }

  window.XJ.pages = Object.assign(window.XJ.pages || {}, { destinationPage, routePage });
})();
