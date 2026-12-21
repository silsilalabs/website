(function () {
  var root = document.documentElement;
  var THEMES = ["light", "dark", "black"];

  function currentTheme() {
    var t = root.dataset.theme;
    return THEMES.indexOf(t) === -1 ? "light" : t;
  }

  // Elements that set their own data-theme (the library preview) follow the page.
  function syncThemed() {
    var theme = currentTheme();
    document.querySelectorAll("[data-follow-theme]").forEach(function (el) {
      el.dataset.theme = theme;
    });
    document.querySelectorAll("[data-theme-choice]").forEach(function (btn) {
      var on = btn.getAttribute("data-theme-choice") === theme;
      btn.setAttribute("aria-pressed", String(on));
    });
    var meta = document.querySelector('meta[name="theme-color"][data-live]');
    if (meta) {
      meta.setAttribute(
        "content",
        theme === "black" ? "#000000" : theme === "dark" ? "#17131A" : "#FBF7F1"
      );
    }
  }

  function applyTheme(next, persist) {
    root.dataset.theme = next;
    root.dataset.scheme = next === "light" ? "light" : "dark";
    root.dataset.themeSource = persist ? "user" : "system";
    if (persist) {
      try {
        localStorage.setItem("sl-theme", next);
      } catch (e) {}
    }
    syncThemed();
  }

  document.querySelectorAll("[data-theme-choice]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(btn.getAttribute("data-theme-choice"), true);
    });
  });

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystemChange = function (event) {
      if (root.dataset.themeSource !== "user") {
        applyTheme(event.matches ? "dark" : "light", false);
      }
    };
    if (mq.addEventListener) {
      mq.addEventListener("change", onSystemChange);
    } else if (mq.addListener) {
      mq.addListener(onSystemChange);
    }
  }

  // Library preview: switch the brand and the text direction.
  var preview = document.querySelector("[data-ui-preview]");
  if (preview) {
    var brandName = document.querySelector("[data-preview-brand-name]");
    document.querySelectorAll("[data-brand-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var brand = btn.getAttribute("data-brand-choice");
        preview.dataset.brand = brand;
        if (brandName) brandName.textContent = btn.getAttribute("data-brand-label") || brand;
        document.querySelectorAll("[data-brand-choice]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
      });
    });
    document.querySelectorAll("[data-dir-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dir = btn.getAttribute("data-dir-choice");
        preview.querySelectorAll("[data-i18n-en]").forEach(function (el) {
          el.textContent = el.getAttribute(dir === "rtl" ? "data-i18n-ar" : "data-i18n-en");
        });
        preview.setAttribute("dir", dir);
        preview.setAttribute("lang", dir === "rtl" ? "ar" : "en");
        document.querySelectorAll("[data-dir-choice]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
      });
    });
    // Preview switch control is a real toggle.
    preview.querySelectorAll("[data-preview-switch]").forEach(function (sw) {
      sw.addEventListener("click", function () {
        var on = sw.getAttribute("aria-checked") !== "true";
        sw.setAttribute("aria-checked", String(on));
      });
    });
  }

  syncThemed();
})();
