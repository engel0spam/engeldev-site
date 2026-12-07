// Engel Dev motion: four layers (A quiet touch, B settle in, C living hero, D scroll story). Turns concepts on with classes on <html>; see motion.css.
// Nothing moves for visitors who ask their device for reduced motion, unless the preview forces it.
(function () {
  "use strict";
  var root = document.documentElement;
  var reduced = matchMedia("(prefers-reduced-motion: reduce)");
  var forced = false;
  // Respect the setting if it changes while the page is open
  if (reduced.addEventListener) reduced.addEventListener("change", function () { if (!forced) root.classList.toggle("m-ok", !reduced.matches); });
  var active = {};
  var timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  // ---- A · Quiet touch: theme switch cross-fades
  var toggle = $(".theme-toggle");
  if (toggle) toggle.addEventListener("click", function (e) {
    if (!active.a || !root.classList.contains("m-ok") || !document.startViewTransition) return;
    e.stopImmediatePropagation();
    document.startViewTransition(function () {
      var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
      root.dataset.theme = dark ? "light" : "dark";
      localStorage.setItem("theme", root.dataset.theme);
    });
  }, true);

  // ---- B · Settle in: reveal blocks once as they scroll into view
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: .12 }) : null;
  function markReveals() {
    $$(".section-title, .app-card, .cta-band, .about-inner > div, .split-inner, .gc, .faq").forEach(function (el) { el.setAttribute("data-reveal", ""); });
    // Items in a grid come in one after another
    $$(".why li, .feature-grid > *, .steps > *, .price-cards > *").forEach(function (el) {
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.setAttribute("data-reveal", ""); el.style.setProperty("--d", (i % 3) * 0.08 + "s");
    });
    $$("[data-reveal]").forEach(function (el) { el.classList.remove("is-in"); if (io) io.observe(el); else el.classList.add("is-in"); });
  }
  function unmarkReveals() { $$("[data-reveal]").forEach(function (el) { if (io) io.unobserve(el); el.removeAttribute("data-reveal"); el.classList.remove("is-in"); }); }

  // ---- C · Living hero: the chips act out ticking off chores
  var tasks = [["Make your bed", 10], ["Feed the dog", 15], ["Read for 20 min", 20], ["Unload the dishwasher", 15]];
  var chip = $(".hero-chip-points"), streak = $(".hero-chip-streak");
  if (chip && !$(".m-task", chip)) {
    var t = chip.childNodes[1];
    if (t && t.nodeType === 3) { var s = document.createElement("span"); s.className = "m-task"; s.textContent = t.textContent.trim(); chip.replaceChild(s, t); chip.insertBefore(document.createTextNode(" "), s.nextSibling); }
  }
  if (streak && !$(".m-num", streak)) { var tn = streak.lastChild; if (tn && tn.nodeType === 3) { var w = document.createElement("span"); w.innerHTML = tn.textContent.replace(/(\d+)/, '<span class="m-num">$1</span>'); streak.replaceChild(w, tn); } }
  var taskIndex = 0;
  function confetti(from) {
    var host = $(".hero-visual"); if (!host || !from) return;
    var hb = host.getBoundingClientRect(), b = from.getBoundingClientRect();
    var colors = ["var(--accent-bg)", "var(--peach)", "#7BD389", "#FFD166"];
    for (var i = 0; i < 10; i++) {
      var p = document.createElement("span"); p.className = "m-confetti";
      var ang = Math.PI * (1.1 + Math.random() * 0.8), dist = 26 + Math.random() * 30;
      p.style.left = (b.left - hb.left + b.width / 2) + "px"; p.style.top = (b.top - hb.top + b.height / 2) + "px";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--tx", Math.cos(ang) * dist + "px"); p.style.setProperty("--ty", Math.sin(ang) * dist + "px");
      host.appendChild(p); setTimeout(p.remove.bind(p), 900);
    }
  }
  function countTo(el, n) {
    var start = performance.now();
    (function step(now) { var k = Math.min(1, (now - start) / 450); el.textContent = "+" + Math.round(n * k) + " pts"; if (k < 1 && active.c) requestAnimationFrame(step); })(start);
  }
  function tick() {
    if (!active.c || !chip) return;
    chip.classList.add("is-swapping", "is-unchecked");
    later(function () {
      taskIndex = (taskIndex + 1) % tasks.length;
      $(".m-task", chip).textContent = tasks[taskIndex][0];
      $("b", chip).textContent = "+0 pts";
      chip.classList.remove("is-swapping");
    }, 320);
    later(function () { chip.classList.remove("is-unchecked"); confetti($(".hero-chip-check", chip)); countTo($("b", chip), tasks[taskIndex][1]); }, 1100);
    later(tick, 3600);
  }
  function startHero() {
    if (streak) { var n = $(".m-num", streak); n.textContent = "22"; later(function () { n.textContent = "23"; streak.classList.remove("is-bump"); void streak.offsetWidth; streak.classList.add("is-bump"); }, 1400); }
    later(tick, 2600);
  }
  function resetHero() {
    if (chip) { taskIndex = 0; chip.classList.remove("is-swapping", "is-unchecked"); $(".m-task", chip).textContent = tasks[0][0]; $("b", chip).textContent = "+10 pts"; }
    if (streak) { $(".m-num", streak).textContent = "23"; streak.classList.remove("is-bump"); }
  }
  var visual = $(".hero-visual");
  window.addEventListener("pointermove", function (e) {
    if (!active.c || !visual || e.pointerType !== "mouse") return;
    visual.style.setProperty("--px", (e.clientX / innerWidth - 0.5) * 2);
    visual.style.setProperty("--py", (e.clientY / innerHeight - 0.5) * 2);
  }, { passive: true });

  // ---- D · Scroll story: scroll position drives a few values the CSS uses
  var bar = null, hero = $(".hero"), queued = false;
  function onScroll() {
    queued = false;
    if (!active.d) return;
    var max = document.documentElement.scrollHeight - innerHeight;
    root.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
    if (hero) hero.style.setProperty("--hp", Math.min(1, Math.max(0, scrollY / hero.offsetHeight)).toFixed(4));
    $$(".app-card, .cta-band").forEach(function (el) {
      var r = el.getBoundingClientRect();
      var sp = ((r.top + r.height / 2) - innerHeight / 2) / innerHeight;
      el.style.setProperty("--sp", Math.max(-1, Math.min(1, sp)).toFixed(4));
    });
  }
  window.addEventListener("scroll", function () { if (active.d && !queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", function () { if (active.d) onScroll(); });
  var why = $(".why");
  if (why) why.addEventListener("pointermove", function (e) {
    if (!active.d) return;
    var r = why.getBoundingClientRect();
    why.style.setProperty("--mx", e.clientX - r.left + "px"); why.style.setProperty("--my", e.clientY - r.top + "px");
  });
  if (why) why.addEventListener("pointerleave", function () { why.style.removeProperty("--mx"); why.style.removeProperty("--my"); });

  // ---- Switching concepts on and off
  function apply(list, force, initial) {
    clearTimers(); resetHero(); unmarkReveals();
    active = {}; (list || []).forEach(function (k) { active[k] = true; });
    ["a", "b", "c", "d"].forEach(function (k) { root.classList.toggle("m-" + k, !!active[k]); });
    forced = !!force; root.classList.toggle("m-ok", forced || !reduced.matches);
    if (active.b) markReveals();
    if (active.c) startHero();
    if (active.d) { if (!bar) { bar = document.createElement("div"); bar.className = "m-progress"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar); } onScroll(); }
    else { if (bar) { bar.remove(); bar = null; } ["--p"].forEach(function (v) { root.style.removeProperty(v); }); if (hero) hero.style.removeProperty("--hp"); }
    // Restart CSS load animations (hero text, chips)
    var h = $(".hero-inner"); if (h && !initial) { h.style.display = "none"; void h.offsetWidth; h.style.display = ""; }
  }
  window.EngelMotion = { apply: apply, reducedMotion: reduced.matches };
  var preset = root.getAttribute("data-motion");
  if (preset) apply(preset.split(/[\s,]+/), false, true);
})();
