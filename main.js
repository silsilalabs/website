(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-theme-toggle]");

  function currentTheme() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  function syncButtons() {
    var theme = currentTheme();
    var isDark = theme === "dark";
    var nextLabel = isDark ? "Switch to light theme" : "Switch to dark theme";
    var textLabel = isDark ? "Light" : "Dark";

    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", nextLabel);
      btn.setAttribute("title", nextLabel);
      var labelEl = btn.querySelector("[data-theme-label]");
      if (labelEl) labelEl.textContent = textLabel;
    });
  }

  function applyTheme(next, persist) {
    root.dataset.theme = next;
    root.dataset.themeSource = persist ? "user" : "system";
    if (persist) {
      try {
        localStorage.setItem("sl-theme", next);
      } catch (e) {}
    }
    syncButtons();
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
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

  syncButtons();
})();
