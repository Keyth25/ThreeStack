/* ============================================================
   IMPACT TRAVEL ASIA — Theme manager (light / dark)
   Shared by every page: persists the choice in localStorage,
   follows the OS preference until the visitor picks a theme,
   and plays a circular reveal transition from the toggle.
   ============================================================ */
(function () {
  "use strict";

  var THEME_KEY = "ita_theme";
  var root = document.documentElement;
  var darkQuery   = window.matchMedia("(prefers-color-scheme: dark)");
  var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function storedTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  function systemTheme() { return darkQuery.matches ? "dark" : "light"; }
  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncToggleButtons() {
    var isDark = currentTheme() === "dark";
    var label = isDark ? "Switch to light mode" : "Switch to dark mode";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    syncToggleButtons();
  }

  /* ---------- Toggle with a circular reveal ---------- */
  function toggleTheme(x, y) {
    var next = currentTheme() === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* private mode */ }

    /* instant swap when motion is reduced or View Transitions unsupported */
    if (reduceQuery.matches || typeof document.startViewTransition !== "function") {
      applyTheme(next);
      return;
    }

    var radius = Math.hypot(
      Math.max(x, window.innerWidth  - x),
      Math.max(y, window.innerHeight - y)
    );

    var transition;
    try {
      transition = document.startViewTransition(function () {
        applyTheme(next);
      });
    } catch (e) {
      applyTheme(next);
      return;
    }
    transition.ready.then(function () {
      root.animate(
        {
          clipPath: [
            "circle(0px at " + x + "px " + y + "px)",
            "circle(" + radius + "px at " + x + "px " + y + "px)"
          ]
        },
        {
          duration: 650,
          easing: "cubic-bezier(.22, .8, .32, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    }).catch(function () { /* transition skipped */ });
  }

  /* ---------- Wire every theme toggle button ---------- */
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var x = e.clientX;
      var y = e.clientY;
      /* keyboard activation reports 0,0 — use the button's center instead */
      if (!x && !y) {
        var box = btn.getBoundingClientRect();
        x = box.left + box.width  / 2;
        y = box.top  + box.height / 2;
      }
      toggleTheme(x, y);
    });
  });

  /* follow the OS theme while the visitor has no saved choice */
  function onSystemChange() {
    if (!storedTheme()) applyTheme(systemTheme());
  }
  if (darkQuery.addEventListener) darkQuery.addEventListener("change", onSystemChange);
  else if (darkQuery.addListener) darkQuery.addListener(onSystemChange);

  syncToggleButtons();
})();
