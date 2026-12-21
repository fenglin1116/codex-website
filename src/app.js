(function () {
  const XJ = window.XJ;
  const main = document.getElementById("main-content");
  const toastRegion = document.getElementById("toast-region");

  function render(shouldScroll = false) {
    const route = XJ.parseRoute();
    let page;
    if (route.pathname === "/") page = XJ.pages.homePage();
    else if (route.pathname === "/discover") page = XJ.pages.discoverPage(route.query);
    else if (route.pathname === "/saved") page = XJ.pages.savedPage();
    else if (/^\/destination\/[^/]+$/.test(route.pathname)) page = XJ.pages.destinationPage(decodeURIComponent(route.pathname.split("/")[2]));
    else if (/^\/routes\/[^/]+$/.test(route.pathname)) page = XJ.pages.routePage(decodeURIComponent(route.pathname.split("/")[2]));
    else page = XJ.pages.missingPage("这条小路走不通", "你访问的页面不存在，回到主路重新选个方向吧。");

    XJ.siteHeader(route.pathname);
    main.innerHTML = page.html;
    XJ.siteFooter();
    document.title = page.title;
    document.body.classList.remove("filters-open");
    if (shouldScroll) {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
  }

  function collectFilters(form) {
    const data = new FormData(form);
    const values = {
      q: String(data.get("q") || "").trim(),
      region: data.getAll("region").map(String),
      theme: data.getAll("theme").map(String),
      month: String(data.get("month") || ""),
      days: String(data.get("days") || ""),
      budget: String(data.get("budget") || ""),
      sort: document.querySelector("[data-sort]")?.value || "recommended",
    };
    if (values.sort === "recommended") delete values.sort;
    return values;
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = XJ.icon("check") + "<span></span>";
    toast.querySelector("span").textContent = message;
    toastRegion.replaceChildren(toast);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toastRegion.replaceChildren(), 2800);
  }

  document.addEventListener("submit", (event) => {
    const searchForm = event.target.closest("[data-search-form]");
    const filterForm = event.target.closest("[data-filter-form]");
    if (searchForm) {
      event.preventDefault();
      const data = new FormData(searchForm);
      XJ.navigate("/discover", {
        q: String(data.get("q") || "").trim(),
        month: String(data.get("month") || ""),
        days: String(data.get("days") || ""),
      });
    }
    if (filterForm) {
      event.preventDefault();
      XJ.navigate("/discover", collectFilters(filterForm));
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.matches("[data-filter-change]")) {
      const form = event.target.closest("[data-filter-form]");
      if (form) XJ.navigate("/discover", collectFilters(form));
    }
    if (event.target.matches("[data-sort]")) {
      const form = document.querySelector("[data-filter-form]");
      if (form) XJ.navigate("/discover", collectFilters(form));
    }
  });

  document.addEventListener("click", async (event) => {
    const favoriteButton = event.target.closest("[data-favorite]");
    if (favoriteButton) {
      XJ.toggleFavorite(favoriteButton.dataset.type, favoriteButton.dataset.id);
      return;
    }
    if (event.target.closest("[data-clear-filters]")) {
      XJ.navigate("/discover");
      return;
    }
    if (event.target.closest("[data-filter-open]")) {
      document.body.classList.add("filters-open");
      document.querySelector("#filters-panel")?.setAttribute("aria-hidden", "false");
      return;
    }
    if (event.target.closest("[data-filter-close]")) {
      document.body.classList.remove("filters-open");
      return;
    }
    if (event.target.closest("[data-share]")) {
      try {
        await navigator.clipboard.writeText(location.href);
        showToast("分享链接已复制");
      } catch (_error) {
        showToast("请复制浏览器地址栏中的链接");
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") document.body.classList.remove("filters-open");
  });

  XJ.subscribe("toast", showToast);
  XJ.subscribe("render", () => render(false));
  window.addEventListener("hashchange", () => render(true));
  render(false);
})();
