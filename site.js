// Builds the app cards, "Coming next" and the footer app links from apps.js.
// Plain JavaScript, no libraries, no tracking.
(function () {
  "use strict";
  var apps = window.ENGELDEV_APPS || [];
  var upcoming = window.ENGELDEV_UPCOMING || [];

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

  function linkEl(link, cls) {
    return el("a", { href: link.href, class: cls, target: link.external ? "_blank" : null,
                     rel: link.external ? "noopener" : null, "aria-label": link.label, text: link.text });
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

  // Available apps first, then featured ones, then the rest in list order.
  function ordered() {
    var rank = function (a) { return (a.status === "available" ? 0 : 2) + (a.featured ? 0 : 1); };
    return apps.map(function (a, i) { return { a: a, i: i }; })
      .sort(function (x, y) { return rank(x.a) - rank(y.a) || x.i - y.i; })
      .map(function (x) { return x.a; });
  }

  // ---- One large card per app, alternating sides
  function appCard(app, index) {
    var l = app.links || {};
    var shots = app.screenshots || (app.screenshot ? [app.screenshot] : []);
    var buttons = el("div", { class: "card-actions" },
      l.appStore ? linkEl({ href: l.appStore, text: "Download", external: true, label: "Download " + app.name + " on the App Store" }, "button primary small-button") : null,
      !l.appStore && l.web ? linkEl({ href: l.web, text: "Open " + app.name, external: true }, "button primary small-button") : null,
      l.page ? linkEl({ href: l.page, text: "Learn more" }, "button small-button") : null,
      shareButton(app, "button small-button"));
    var text = el("div", { class: "app-text" },
      el("div", { class: "app-meta" },
        el("img", { class: "icon", src: app.icon, alt: "", width: 62, height: 62, loading: "lazy" }),
        el("div", {}, el("p", { class: "eyebrow", text: app.eyebrow || (app.categories || [""])[0] }),
          el("small", { text: (app.platforms || []).join(" · ") }))),
      app.status !== "available" ? el("span", { class: "status-pill", text: app.statusNote || "Coming soon" }) : null,
      el("h2", { text: app.headline || app.name }),
      el("p", { text: app.description }),
      el("ul", { class: "highlights" }, ...(app.highlights || []).slice(0, 5).map(function (h) { return el("li", { text: h }); })),
      buttons,
      app.priceNote || app.pricing ? el("p", { class: "price-note small", text: app.priceNote || app.pricing }) : null);
    var pics = el("div", { class: "app-shots" + (app.shotKind === "tablet" ? " tablet" : ""), "aria-hidden": "true" },
      ...shots.slice(0, 2).map(function (src, i) {
        var light = (app.screenshotsLight || [])[i];
        return el("span", { class: "shot" },
          el("img", { class: light ? "shot-dark" : null, src: src, alt: "", loading: "lazy" }),
          light ? el("img", { class: "shot-light", src: light, alt: "", loading: "lazy" }) : null);
      }));
    return el("article", { class: "app-card" + (index % 2 ? " reverse" : ""), "aria-label": app.name }, text, pics);
  }

  function renderApps() {
    var host = document.getElementById("app-list");
    ordered().forEach(function (app, i) { host.appendChild(appCard(app, i)); });
  }

  function renderUpcoming() {
    var host = document.getElementById("upcoming");
    upcoming.forEach(function (u) {
      host.appendChild(el("li", {}, el("h3", { text: u.name }), el("p", { text: u.note })));
    });
    if (!upcoming.length) host.hidden = true;
  }

  function renderFooter() {
    var host = document.getElementById("footer-apps");
    host.appendChild(el("h3", { text: "Apps" }));
    var ul = el("ul");
    ordered().forEach(function (a) {
      var l = a.links || {};
      var href = l.page || l.appStore || l.web;
      if (href) ul.appendChild(el("li", {}, linkEl({ href: href, text: a.name, external: !l.page })));
    });
    host.appendChild(ul);
  }

  renderApps();
  renderUpcoming();
  renderFooter();
})();
