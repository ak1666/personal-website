(function () {
  "use strict";

  var LOCALES = window.SITE_LOCALES || {};
  var SUPPORTED_LANGS = Object.keys(LOCALES);
  var STORAGE_LANG_KEY = "site_lang";
  var STORAGE_THEME_KEY = "site_theme";
  var MAX_NAME_LEN = 80;
  var MAX_MESSAGE_LEN = 500;

  var currentLang = "en";
  var lastStatusKey = "";
  var lastStatusType = "";

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage failures in private/restricted contexts
    }
  }

  function detectInitialLanguage() {
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get("lang");
    if (urlLang && SUPPORTED_LANGS.indexOf(urlLang) !== -1) {
      return urlLang;
    }
    var saved = safeStorageGet(STORAGE_LANG_KEY);
    if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) {
      return saved;
    }
    return "en";
  }

  function getTopVisibleSection() {
    var sections = document.querySelectorAll("main section[id]");
    var best = null;
    var bestDist = Infinity;
    sections.forEach(function (sec) {
      var rect = sec.getBoundingClientRect();
      var dist = Math.abs(rect.top - 76);
      if (rect.bottom > 76 && dist < bestDist) {
        bestDist = dist;
        best = { el: sec, top: rect.top };
      }
    });
    return best;
  }

  function setStatus(type, dictKey) {
    var statusEl = document.getElementById("form-status");
    if (!statusEl) return;
    var dict = LOCALES[currentLang] || LOCALES.en;
    lastStatusKey = dictKey;
    lastStatusType = type;

    if (!dictKey) {
      statusEl.className = "form-status";
      statusEl.textContent = "";
      return;
    }

    statusEl.className = "form-status " + type;
    statusEl.textContent = "";
    window.requestAnimationFrame(function () {
      statusEl.textContent = dict[dictKey] || "";
    });
  }

  function applyLanguage(lang, preserveAnchor) {
    var chosen = SUPPORTED_LANGS.indexOf(lang) !== -1 ? lang : "en";
    var dict = LOCALES[chosen];
    if (!dict) return;

    var anchor = preserveAnchor ? getTopVisibleSection() : null;

    currentLang = chosen;
    document.documentElement.lang = chosen;
    document.title = dict.metaTitle;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.metaDescription);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === chosen;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (lastStatusKey) {
      setStatus(lastStatusType, lastStatusKey);
    }

    if (anchor && anchor.el) {
      var newTop = anchor.el.getBoundingClientRect().top;
      var delta = newTop - anchor.top;
      if (Math.abs(delta) > 2) {
        window.scrollBy({ top: delta, behavior: "auto" });
      }
    }

    safeStorageSet(STORAGE_LANG_KEY, chosen);

    try {
      var nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set("lang", chosen);
      window.history.replaceState(null, "", nextUrl.toString());
    } catch (_) {
      // Ignore history restrictions
    }
  }

  function applyTheme(theme) {
    var isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(isDark));
    }
    safeStorageSet(STORAGE_THEME_KEY, isDark ? "dark" : "light");
  }

  function initTheme() {
    var isDarkInitial = document.documentElement.getAttribute("data-theme") === "dark";
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(isDarkInitial));
      themeBtn.addEventListener("click", function () {
        var isDark = document.documentElement.getAttribute("data-theme") === "dark";
        applyTheme(isDark ? "light" : "dark");
      });
    }
  }

  function initNavigation() {
    var menuToggle = document.getElementById("menu-toggle");
    var nav = document.getElementById("primary-nav");
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".primary-nav .nav-link"));

    function closeMenu(restoreFocus) {
      if (!nav || !menuToggle) return;
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      if (restoreFocus) {
        menuToggle.focus();
      }
    }

    if (menuToggle && nav) {
      menuToggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });

      navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          closeMenu(false);
        });
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && nav.classList.contains("open")) {
          closeMenu(true);
        }
      });

      document.addEventListener("click", function (event) {
        if (nav.classList.contains("open") && !nav.contains(event.target) && !menuToggle.contains(event.target)) {
          closeMenu(false);
        }
      });
    }

    function setActiveNav(id) {
      navLinks.forEach(function (link) {
        var match = link.getAttribute("href") === "#" + id;
        link.classList.toggle("active", match);
        if (match) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
    if ("IntersectionObserver" in window && sections.length > 0) {
      var sectionObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.getAttribute("id"));
            }
          });
        },
        { rootMargin: "-20% 0px -45% 0px" }
      );
      sections.forEach(function (sec) {
        sectionObserver.observe(sec);
      });

      window.addEventListener(
        "scroll",
        function () {
          var nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
          if (nearBottom && sections.length > 0) {
            setActiveNav(sections[sections.length - 1].getAttribute("id"));
          }
        },
        { passive: true }
      );
    }
  }

  function initRevealAnimations() {
    var targets = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("visible");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  function clearInvalidState(field) {
    if (!field) return;
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  }

  function markInvalidState(field, errorKey) {
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", "form-status");
    setStatus("error", errorKey);
    field.focus();
  }

  function buildValidatedDraft() {
    var nameInput = document.getElementById("visitor-name");
    var topicSelect = document.getElementById("visitor-topic");
    var messageInput = document.getElementById("visitor-message");

    clearInvalidState(nameInput);
    clearInvalidState(messageInput);

    var name = (nameInput.value || "").trim();
    var message = (messageInput.value || "").trim();
    var selectedOption = topicSelect.options && topicSelect.selectedIndex >= 0
      ? topicSelect.options[topicSelect.selectedIndex]
      : null;
    var topicText = selectedOption ? selectedOption.textContent.trim() : "";

    if (name.length < 2) {
      markInvalidState(nameInput, "errNameRequired");
      return null;
    }
    if (name.length > MAX_NAME_LEN) {
      markInvalidState(nameInput, "errNameTooLong");
      return null;
    }

    if (message.length < 5) {
      markInvalidState(messageInput, "errMessageRequired");
      return null;
    }
    if (message.length > MAX_MESSAGE_LEN) {
      markInvalidState(messageInput, "errMessageTooLong");
      return null;
    }

    return "[" + topicText + "] " + name + ": " + message;
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    var copyBtn = document.getElementById("copy-draft-btn");
    var nameInput = document.getElementById("visitor-name");
    var messageInput = document.getElementById("visitor-message");

    if (!form) return;

    [nameInput, messageInput].forEach(function (input) {
      if (input) {
        input.addEventListener("input", function () {
          clearInvalidState(input);
        });
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var draft = buildValidatedDraft();
      if (!draft) return;

      var tgUrl = "https://t.me/akezhansarkyt?text=" + encodeURIComponent(draft);
      var popup = window.open(tgUrl, "_blank", "noopener,noreferrer");
      if (popup) {
        setStatus("success", "statusOpenedTelegram");
      } else {
        setStatus("error", "statusPopupBlocked");
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async function () {
        var draft = buildValidatedDraft();
        if (!draft) return;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(draft);
            setStatus("success", "statusCopied");
            return;
          } catch (_) {
            // Fall through to fallback message
          }
        }
        setStatus("error", "statusCopyFallback");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(detectInitialLanguage(), false);

    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"), true);
      });
    });

    initTheme();
    initNavigation();
    initRevealAnimations();
    initContactForm();
  });
})();
