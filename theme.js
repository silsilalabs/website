// Resolve the theme before first paint to avoid a flash of the wrong colours.
// data-theme matches @silsilalabs/ui (light, dark, black); data-scheme is
// light or dark so site styles can treat dark and black alike.
(function () {
  var root = document.documentElement;
  var saved = null;
  try {
    saved = localStorage.getItem("sl-theme");
  } catch (e) {}

  var theme;
  if (saved === "light" || saved === "dark" || saved === "black") {
    theme = saved;
    root.dataset.themeSource = "user";
  } else {
    var prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    theme = prefersDark ? "dark" : "light";
    root.dataset.themeSource = "system";
  }
  root.dataset.theme = theme;
  root.dataset.scheme = theme === "light" ? "light" : "dark";
})();
