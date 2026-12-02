// Builds the spotlight, the app directory (search, category chips, sort), "Coming next" and the footer
// from apps.js. Plain JavaScript, no libraries, no tracking.
(function () {
  "use strict";
  var apps = window.ENGELDEV_APPS || [];
  var upcoming = window.ENGELDEV_UPCOMING || [];
  var state = { q: "", category: "All", sort: "featured" };

  // Small DOM helper: el("a", { href: "x", class: "y" }, child, "text", …)
  function el(tag, attrs) {
    var node = document.createElement(tag);
    for (var k in attrs || {}) {
      if (attrs[k] == null || attrs[k] === false) continue;
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  var statusLabel = { available: "Available", beta: "Beta", "coming-soon": "Coming soon" };

  function primaryLink(app) {
    var l = app.links || {};
    if (l.appStore) return { href: l.appStore, text: "View on the App Store", external: true };
    if (l.web) return { href: l.web, text: "Open " + app.name, external: true };
    if (l.page) return { href: l.page, text: "Learn more" };
    return null;
  }

  function linkEl(link, cls) {
    return el("a", { href: link.href, class: cls, target: link.external ? "_blank" : null,
                     rel: link.external ? "noopener" : null, text: link.text });
  }

  // A Share button for an app: its page on this site, or else its store or web link (see share.js).
  var shareIcon = '<svg class="share-icon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
  function shareButton(app, cls) {
    var l = app.links || {};
    var url = l.page || l.appStore || l.web;
    if (!url) return null;
    var b = el("button", { type: "button", class: cls + " share-button", "data-share": "",
      "data-share-url": url, "data-share-title": app.name, "data-share-text": app.tagline,
      "aria-label": "Share " + app.name });
    b.innerHTML = shareIcon;
    b.appendChild(el("span", { class: "share-label", text: "Share" }));
    return b;
  }

  function badges(app) {
    var row = el("div", { class: "badges" });
    row.appendChild(el("span", { class: "badge status-" + app.status, text: statusLabel[app.status] || app.status }));
    (app.platforms || []).forEach(function (p) { row.appendChild(el("span", { class: "badge", text: p })); });
    return row;
  }

  // ---- Spotlight: the first featured app, with its screenshot.
  function renderSpotlight() {
    var app = apps.filter(function (a) { return a.featured; })[0];
    var host = document.getElementById("spotlight");
    if (!app) { host.parentNode.hidden = true; return; }
    var link = primaryLink(app);
    var text = el("div", { class: "spotlight-text" },
      el("p", { class: "eyebrow", text: "Featured" }),
      el("div", { class: "app-title" },
        el("img", { src: app.icon, alt: "", width: 64, height: 64, class: "icon icon-lg" }),
        el("h2", { id: "spotlight-title", text: app.name })),
      el("p", { class: "lede", text: app.description }),
      badges(app),
      el("ul", { class: "highlights" }, ...(app.highlights || []).map(function (h) { return el("li", { text: h }); })),
      el("p", { class: "small", text: [app.pricing, app.statusNote].filter(Boolean).join(" · ") }),
      el("div", { class: "actions" }, link ? linkEl(link, "button primary") : null,
        app.links && app.links.support ? linkEl({ href: app.links.support, text: "Support" }, "button") : null,
        shareButton(app, "button")));
    host.appendChild(el("div", { class: "spotlight-card" }, text,
      app.screenshot ? el("img", { class: "shot", src: app.screenshot, alt: app.screenshotAlt || "", loading: "lazy" }) : null));
  }

  // ---- Directory
  function categories() {
    var seen = ["All"];
    apps.forEach(function (a) { (a.categories || []).forEach(function (c) { if (seen.indexOf(c) < 0) seen.push(c); }); });
    return seen;
  }

  function renderChips() {
    var host = document.getElementById("chips");
    host.textContent = "";
    categories().forEach(function (c) {
      var b = el("button", { type: "button", class: "chip", "aria-pressed": String(state.category === c), text: c });
      b.addEventListener("click", function () { state.category = c; renderChips(); renderGrid(); });
      host.appendChild(b);
    });
  }

  function matches(app) {
    if (state.category !== "All" && (app.categories || []).indexOf(state.category) < 0) return false;
    if (!state.q) return true;
    var hay = [app.name, app.tagline, app.description, (app.categories || []).join(" "),
               (app.platforms || []).join(" "), (app.highlights || []).join(" ")].join(" ").toLowerCase();
    return state.q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
  }

  function sorted(list) {
    var copy = list.slice();
    if (state.sort === "name") copy.sort(function (a, b) { return a.name.localeCompare(b.name); });
    else if (state.sort === "newest") copy.sort(function (a, b) { return (b.added || "").localeCompare(a.added || ""); });
    else copy.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
    return copy;
  }

  function card(app) {
    var l = app.links || {};
    var link = l.page ? { href: l.page, text: "Learn more" } : primaryLink(app);
    var more = el("p", { class: "card-links small" },
      l.appStore ? linkEl({ href: l.appStore, text: "App Store", external: true }) : null,
      l.web ? linkEl({ href: l.web, text: "Open app", external: true }) : null,
      l.changelog ? linkEl({ href: l.changelog, text: "What's new" }) : null,
      l.support ? linkEl({ href: l.support, text: "Support" }) : null,
      l.privacy ? linkEl({ href: l.privacy, text: "Privacy" }) : null);
    return el("li", { class: "card" },
      el("div", { class: "app-title" },
        el("img", { src: app.icon, alt: "", width: 48, height: 48, class: "icon", loading: "lazy" }),
        el("div", {}, el("h3", { text: app.name }), el("p", { class: "small muted", text: app.pricing }))),
      el("p", { class: "tagline", text: app.tagline }),
      badges(app),
      el("div", { class: "tags" }, ...(app.categories || []).map(function (c) { return el("span", { class: "tag", text: c }); })),
      el("div", { class: "card-foot" },
        el("div", { class: "card-actions" }, link ? linkEl(link, "button small-button") : null, shareButton(app, "button small-button")),
        more));
  }

  function renderGrid() {
    var list = sorted(apps.filter(matches));
    var grid = document.getElementById("grid");
    grid.textContent = "";
    list.forEach(function (a) { grid.appendChild(card(a)); });
    document.getElementById("results").textContent =
      list.length === apps.length ? "" : list.length + (list.length === 1 ? " app" : " apps") + " found";
    if (!list.length) grid.appendChild(el("li", { class: "empty", text: "No apps match yet. Try another word or category." }));
  }

  // ---- Coming next and footer
  function renderUpcoming() {
    var host = document.getElementById("upcoming");
    upcoming.forEach(function (u) {
      host.appendChild(el("li", { class: "card upcoming-card" }, el("h3", { text: u.name }), el("p", { class: "muted", text: u.note })));
    });
    if (!upcoming.length) host.parentNode.parentNode.hidden = true;
  }

  function renderFooter() {
    var host = document.getElementById("footer-apps");
    host.appendChild(el("h3", { text: "Apps" }));
    var ul = el("ul");
    apps.forEach(function (a) {
      var link = primaryLink(a);
      if (link) ul.appendChild(el("li", {}, linkEl({ href: (a.links || {}).page || link.href, text: a.name, external: !(a.links || {}).page && link.external })));
    });
    host.appendChild(ul);
    var platforms = {};
    apps.forEach(function (a) { (a.platforms || []).forEach(function (p) { platforms[p] = true; }); });
    document.getElementById("stat-apps").textContent = apps.length;
    document.getElementById("stat-platforms").textContent = Object.keys(platforms).length;
  }

  // ---- Wiring
  document.getElementById("q").addEventListener("input", function (e) {
    state.q = e.target.value.trim().toLowerCase();
    renderGrid();
  });
  document.getElementById("sort").addEventListener("change", function (e) { state.sort = e.target.value; renderGrid(); });

  renderSpotlight();
  renderChips();
  renderGrid();
  renderUpcoming();
  renderFooter();
})();
