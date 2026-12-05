// Preview-only switcher for the motion concepts. Not part of the live site.
(function () {
  "use strict";
  var info = {
    none: ["Today", "The site as it is now: only the phones rise in on load."],
    a: ["A · Quiet touch", "Only reacts to you: buttons lift and press, nav links underline, cards and icons respond on hover, the theme cross-fades."],
    b: ["B · Settle in", "The hero text and chips ease in on load, and each section softly rises into place once as you scroll to it."],
    c: ["C · Living hero", "The hero acts out Group Quest: chores tick off with a little burst, points count up, the streak bumps, and the scene follows your cursor."],
    d: ["D · Scroll story", "Scroll drives motion: hero phones drift apart, screenshots parallax, a progress line runs along the top, and the 'why' grid lights up under your cursor."]
  };
  var on = (new URLSearchParams(location.search).get("m") || "a").split(",").filter(function (k) { return info[k] && k !== "none"; });
  var css = ".mlab{position:fixed;z-index:50;left:50%;bottom:16px;transform:translateX(-50%);width:min(880px,calc(100% - 24px));" +
    "background:color-mix(in srgb,var(--surface) 92%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);" +
    "border:1px solid var(--line);border-radius:16px;box-shadow:0 20px 50px -20px rgba(22,26,46,.35);padding:12px 14px;font-size:14px;color:var(--text)}" +
    ".mlab-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.mlab b{font-weight:700;margin-right:4px}" +
    ".mlab button{font:600 13px/1 'Plus Jakarta Sans',sans-serif;height:32px;padding:0 12px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--text);cursor:pointer}" +
    ".mlab button[aria-pressed=true]{background:var(--accent-bg);color:var(--accent-ink);border-color:transparent}" +
    ".mlab .mlab-replay{margin-left:auto}.mlab p{margin:8px 2px 0;font-size:13px;color:var(--muted);line-height:1.45}.mlab p strong{color:var(--text)}" +
    ".mlab-hide{position:absolute;top:-12px;right:10px;width:24px!important;height:24px!important;padding:0!important}" +
    ".mlab.is-min p,.mlab.is-min .mlab-opt{display:none}" +
    "@media(max-width:600px){.mlab{bottom:8px;padding:10px}.mlab p{display:none}.mlab button{height:30px;padding:0 10px;font-size:12px}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var box = document.createElement("div"); box.className = "mlab"; box.setAttribute("role", "region"); box.setAttribute("aria-label", "Motion concepts");
  box.innerHTML = '<div class="mlab-row"><b>Motion</b></div><p></p>';
  var row = box.firstChild, desc = box.lastChild;
  ["none", "a", "b", "c", "d"].forEach(function (k) {
    var b = document.createElement("button"); b.type = "button"; b.className = "mlab-opt"; b.dataset.k = k;
    b.textContent = k === "none" ? "Today" : info[k][0].split(" · ")[0] + " " + info[k][0].split(" · ")[1];
    b.addEventListener("click", function (e) {
      if (k === "none") on = [];
      else if (e.shiftKey || e.metaKey || e.ctrlKey || combine) on = on.indexOf(k) >= 0 ? on.filter(function (x) { return x !== k; }) : on.concat(k).sort();
      else on = [k];
      run(false);
    });
    row.appendChild(b);
  });
  var combine = false;
  var mix = document.createElement("button"); mix.type = "button"; mix.className = "mlab-opt"; mix.textContent = "Combine";
  mix.title = "Turn on to pick several concepts at once";
  mix.addEventListener("click", function () { combine = !combine; mix.setAttribute("aria-pressed", combine); });
  mix.setAttribute("aria-pressed", "false"); row.appendChild(mix);
  var rp = document.createElement("button"); rp.type = "button"; rp.className = "mlab-replay"; rp.textContent = "↺ Replay";
  rp.addEventListener("click", function () { run(true); }); row.appendChild(rp);
  var hide = document.createElement("button"); hide.type = "button"; hide.className = "mlab-hide"; hide.textContent = "–"; hide.setAttribute("aria-label", "Minimise");
  hide.addEventListener("click", function () { box.classList.toggle("is-min"); hide.textContent = box.classList.contains("is-min") ? "+" : "–"; });
  box.appendChild(hide);
  document.body.appendChild(box);
  function run(top) {
    if (top) window.scrollTo({ top: 0, behavior: "instant" });
    window.EngelMotion.apply(on, true);
    Array.prototype.forEach.call(row.querySelectorAll("[data-k]"), function (b) {
      b.setAttribute("aria-pressed", b.dataset.k === "none" ? on.length === 0 : on.indexOf(b.dataset.k) >= 0);
    });
    var keys = on.length ? on : ["none"];
    desc.innerHTML = keys.map(function (k) { return "<strong>" + info[k][0] + ".</strong> " + info[k][1]; }).join("<br>") +
      (window.EngelMotion.reducedMotion ? "<br><em>Your device asks for reduced motion. The preview shows the motion anyway; the real site would stay still for you.</em>" : "");
    var u = new URL(location.href); u.searchParams.set("m", on.join(",") || "none"); history.replaceState(null, "", u);
  }
  run(false);
})();
