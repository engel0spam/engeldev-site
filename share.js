// Share buttons: any <button data-share> shares data-share-url (relative or absolute), with
// data-share-title and data-share-text. Uses the device's share sheet where there is one
// (phones, tablets, Safari), otherwise copies the link and says so. No tracking.
(function () {
  "use strict";
  var live = document.createElement("p");
  live.className = "visually-hidden";
  live.setAttribute("role", "status");
  live.setAttribute("aria-live", "polite");
  document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(live); });

  function say(button, message) {
    var label = button.querySelector(".share-label");
    if (!label) return;
    if (!button.dataset.label) button.dataset.label = label.textContent;
    label.textContent = message;
    live.textContent = message;
    clearTimeout(button._shareTimer);
    button._shareTimer = setTimeout(function () { label.textContent = button.dataset.label; live.textContent = ""; }, 2200);
  }

  function copy(url) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(url);
    return new Promise(function (resolve, reject) {
      var box = document.createElement("textarea");
      box.value = url;
      box.setAttribute("readonly", "");
      box.style.position = "fixed";
      box.style.opacity = "0";
      document.body.appendChild(box);
      box.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(box);
      ok ? resolve() : reject();
    });
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-share]");
    if (!button) return;
    event.preventDefault();
    var url = new URL(button.getAttribute("data-share-url") || location.href, document.baseURI).href;
    var data = { title: button.getAttribute("data-share-title") || document.title,
                 text: button.getAttribute("data-share-text") || "", url: url };
    if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
      navigator.share(data).catch(function (err) {
        if (err && err.name === "AbortError") return;   // the visitor closed the share sheet
        copy(url).then(function () { say(button, "Link copied"); }, function () { window.prompt("Copy this link:", url); });
      });
      return;
    }
    copy(url).then(function () { say(button, "Link copied"); }, function () { window.prompt("Copy this link:", url); });
  });
})();
