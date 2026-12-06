(function () {
  "use strict";

  var LOCALES = window.SITE_LOCALES || {};
  var SUPPORTED = Object.keys(LOCALES);
  if (SUPPORTED.length === 0) return;

  function applyErrLang(lang) {
    var chosen = SUPPORTED.indexOf(lang) !== -1 ? lang : "en";
    var dict = LOCALES[chosen] || LOCALES.en;
    document.documentElement.lang = chosen;
    document.title = dict.err404DocTitle;

    var titleEl = document.getElementById("err-title");
    var descEl = document.getElementById("err-desc");
    var homeLink = document.getElementById("err-home");
    var groupEl = document.getElementById("err-langs");

    if (titleEl) titleEl.textContent = dict.err404Title;
    if (descEl) descEl.textContent = dict.err404Desc;
    if (groupEl) groupEl.setAttribute("aria-label", dict.langGroupAria);
    if (homeLink) {
      homeLink.textContent = dict.err404Home;
      var base = window.location.protocol === "file:" ? "index.html" : "/index.html";
      homeLink.href = base + "?lang=" + encodeURIComponent(chosen);
    }

    document.querySelectorAll("[data-err-lang]").forEach(function (btn) {
      var isActive = btn.getAttribute("data-err-lang") === chosen;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      window.localStorage.setItem("site_lang", chosen);
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (window.location.protocol !== "file:") {
      var cssLink = document.getElementById("err-stylesheet");
      if (cssLink) cssLink.setAttribute("href", "/css/styles.css");
    }

    var initial = "en";
    try {
      var saved = window.localStorage.getItem("site_lang");
      if (saved && SUPPORTED.indexOf(saved) !== -1) {
        initial = saved;
      }
    } catch (_) {}

    applyErrLang(initial);

    document.querySelectorAll("[data-err-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyErrLang(btn.getAttribute("data-err-lang"));
      });
    });
  });
})();
