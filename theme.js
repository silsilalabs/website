// Resolve theme before first paint to avoid a flash of the wrong color scheme.
(function () {
  var root = document.documentElement;
  var saved = null;
  try {
    saved = localStorage.getItem("sl-theme");
  } catch (e) {}

  if (saved === "light" || saved === "dark") {
    root.dataset.theme = saved;
    root.dataset.themeSource = "user";
  } else {
    var prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = prefersDark ? "dark" : "light";
    root.dataset.themeSource = "system";
  }
})();
