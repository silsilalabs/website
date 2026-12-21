(function () {
  var root = document.documentElement;
  var THEMES = ["light", "dark", "black"];

  function currentTheme() {
    var t = root.dataset.theme;
    return THEMES.indexOf(t) === -1 ? "light" : t;
  }

  // A segmented control is a radio group: one checked button, arrow keys move.
  function setChecked(group, btn) {
    group.querySelectorAll(".sl-segmented__btn").forEach(function (b) {
      var on = b === btn;
      b.setAttribute("aria-checked", String(on));
      b.tabIndex = on ? 0 : -1;
    });
  }

  document.querySelectorAll('.sl-segmented[role="radiogroup"]').forEach(function (group) {
    group.addEventListener("keydown", function (event) {
      var keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
      if (keys.indexOf(event.key) === -1) return;
      var buttons = Array.prototype.slice.call(group.querySelectorAll(".sl-segmented__btn:not(:disabled)"));
      var index = buttons.indexOf(document.activeElement);
      if (index === -1) return;
      var rtl = getComputedStyle(group).direction === "rtl";
      var step = event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 1;
      if (rtl && (event.key === "ArrowLeft" || event.key === "ArrowRight")) step = -step;
      var next =
        event.key === "Home" ? 0 :
        event.key === "End" ? buttons.length - 1 :
        (index + step + buttons.length) % buttons.length;
      event.preventDefault();
      buttons[next].focus();
      buttons[next].click();
    });
  });

  // Every brand element and every theme control follows the page theme.
  function syncThemed() {
    var theme = currentTheme();
    document.querySelectorAll("[data-brand]").forEach(function (el) {
      el.dataset.theme = theme;
    });
    document.querySelectorAll("[data-theme-choice]").forEach(function (btn) {
      var on = btn.getAttribute("data-theme-choice") === theme;
      btn.setAttribute("aria-checked", String(on));
      btn.tabIndex = on ? 0 : -1;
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
    var brandName = preview.querySelector("[data-preview-brand-name]");
    document.querySelectorAll("[data-brand-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        preview.dataset.brand = btn.getAttribute("data-brand-choice");
        if (brandName) brandName.textContent = btn.getAttribute("data-brand-label");
        setChecked(btn.closest(".sl-segmented"), btn);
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
        setChecked(btn.closest(".sl-segmented"), btn);
      });
    });

    // The preview switch is a real checkbox, styled as the library's Switch.
    preview.querySelectorAll("[data-preview-switch]").forEach(function (input) {
      var choice = input.closest(".sl-choice");
      input.addEventListener("change", function () {
        if (input.checked) choice.dataset.selected = "true";
        else delete choice.dataset.selected;
      });
      input.addEventListener("focus", function () {
        if (input.matches(":focus-visible")) choice.dataset.focusVisible = "true";
      });
      input.addEventListener("blur", function () {
        delete choice.dataset.focusVisible;
      });
    });
  }

  syncThemed();
})();
