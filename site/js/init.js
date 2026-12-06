(function () {
  "use strict";
  document.documentElement.classList.add("js");
  try {
    var savedTheme = window.localStorage.getItem("site_theme");
    if (
      savedTheme === "dark" ||
      (!savedTheme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  } catch (_) {
    // Ignore storage restrictions
  }
})();
