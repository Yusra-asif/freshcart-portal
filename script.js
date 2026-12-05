/* =========================================================
   FreshCart Portal - Mobile menu toggle
   - Toggles the .is-open class on the nav
   - Syncs aria-expanded for screen readers
   - Closes the menu when a link is tapped
   - Auto-closes if the viewport grows past the desktop breakpoint
   ========================================================= */
(function () {
  "use strict";

  var toggle = document.getElementById("navToggle");
  var nav    = document.getElementById("primaryNav");

  if (!toggle || !nav) return;

  function setOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  toggle.addEventListener("click", function () {
    setOpen(!isOpen());
  });

  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A" && isOpen()) {
      setOpen(false);
    }
  });

  document.addEventListener("click", function (event) {
    if (!isOpen()) return;
    if (event.target.closest(".site-header")) return;
    setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  var desktop = window.matchMedia("(min-width: 1100px)");
  desktop.addEventListener("change", function (event) {
    if (event.matches) setOpen(false);
  });
})();