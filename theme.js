// Resolve the theme before first paint to avoid a flash of the wrong colours.
// data-theme matches @silsilalabs/ui (light, dark, black); data-scheme is
// light or dark so site styles can treat dark and black alike.
//
// The library keys each brand's dark colours on an element that carries both
// data-brand and data-theme (as its scoped ThemeProvider renders them), so
// every brand element on the page gets the page theme as it is parsed.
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

  function themeBrands(node) {
    if (node.nodeType !== 1) return;
    if (node.hasAttribute("data-brand")) node.dataset.theme = root.dataset.theme;
    var inner = node.querySelectorAll("[data-brand]");
    for (var i = 0; i < inner.length; i++) inner[i].dataset.theme = root.dataset.theme;
  }

  if (window.MutationObserver) {
    var observer = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var added = records[i].addedNodes;
        for (var j = 0; j < added.length; j++) themeBrands(added[j]);
      }
    });
    observer.observe(root, { childList: true, subtree: true });
    document.addEventListener("DOMContentLoaded", function () {
      observer.disconnect();
      themeBrands(root);
    });
  }
})();
