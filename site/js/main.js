(function () {
  "use strict";

  const LOCALES = window.SITE_LOCALES || {};
  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const STORAGE_LANG_KEY = "site_lang";
  const STORAGE_THEME_KEY = "site_theme";

  let currentLang = "en";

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
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang && SUPPORTED_LANGS.includes(urlLang)) {
      return urlLang;
    }
    const saved = safeStorageGet(STORAGE_LANG_KEY);
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
    return "en";
  }

  function applyLanguage(lang) {
    const chosen = SUPPORTED_LANGS.includes(lang) ? lang : "en";
    const dict = LOCALES[chosen];
    if (!dict) return;

    currentLang = chosen;
    document.documentElement.lang = chosen;
    document.title = dict.metaTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.metaDescription);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      const active = btn.getAttribute("data-lang") === chosen;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    safeStorageSet(STORAGE_LANG_KEY, chosen);

    try {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set("lang", chosen);
      window.history.replaceState(null, "", nextUrl.toString());
    } catch (_) {
      // Ignore history restrictions on non-HTTP schemes if any
    }
  }

  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(isDark));
    }
    safeStorageSet(STORAGE_THEME_KEY, isDark ? "dark" : "light");
  }

  function initTheme() {
    const savedTheme = safeStorageGet(STORAGE_THEME_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        applyTheme(isDark ? "light" : "dark");
      });
    }
  }

  function initNavigation() {
    const menuToggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("primary-nav");
    const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));

    if (menuToggle && nav) {
      menuToggle.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });

      navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if ("IntersectionObserver" in window && sections.length > 0) {
      const sectionObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach(function (link) {
                link.classList.toggle("active", link.getAttribute("href") === "#" + id);
              });
            }
          });
        },
        { rootMargin: "-25% 0px -60% 0px" }
      );
      sections.forEach(function (sec) {
        sectionObserver.observe(sec);
      });
    }
  }

  function initRevealAnimations() {
    const targets = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("visible");
      });
      return;
    }
    const observer = new IntersectionObserver(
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

  function buildValidatedDraft() {
    const dict = LOCALES[currentLang] || LOCALES.en;
    const nameInput = document.getElementById("visitor-name");
    const topicSelect = document.getElementById("visitor-topic");
    const messageInput = document.getElementById("visitor-message");
    const statusEl = document.getElementById("form-status");

    const name = (nameInput.value || "").trim();
    const message = (messageInput.value || "").trim();
    const topicText = topicSelect.options[topicSelect.selectedIndex].textContent.trim();

    if (name.length < 2) {
      statusEl.className = "form-status error";
      statusEl.textContent = dict.errNameRequired;
      nameInput.focus();
      return null;
    }

    if (message.length < 5) {
      statusEl.className = "form-status error";
      statusEl.textContent = dict.errMessageRequired;
      messageInput.focus();
      return null;
    }

    return "[" + topicText + "] " + name + ": " + message;
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const copyBtn = document.getElementById("copy-draft-btn");
    const statusEl = document.getElementById("form-status");

    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const draft = buildValidatedDraft();
      if (!draft) return;

      const dict = LOCALES[currentLang] || LOCALES.en;
      statusEl.className = "form-status success";
      statusEl.textContent = dict.statusOpenedTelegram;

      const tgUrl = "https://t.me/share/url?url=" + encodeURIComponent("https://t.me/akezhansarkyt") + "&text=" + encodeURIComponent(draft);
      window.open(tgUrl, "_blank", "noopener,noreferrer");
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async function () {
        const draft = buildValidatedDraft();
        if (!draft) return;
        const dict = LOCALES[currentLang] || LOCALES.en;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(draft);
            statusEl.className = "form-status success";
            statusEl.textContent = dict.statusCopied;
            return;
          } catch (_) {
            // Fall through to fallback message
          }
        }
        statusEl.className = "form-status error";
        statusEl.textContent = dict.statusCopyFallback;
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(detectInitialLanguage());

    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });

    initTheme();
    initNavigation();
    initRevealAnimations();
    initContactForm();
  });
})();
