/* Clinical Quantum® Docs Portal Interactions (Zero-Dependency Vanilla JS) */
(function () {
  "use strict";

  var menuBtn = document.getElementById("menu-btn");
  var closeBtn = document.getElementById("drawer-close");
  var sidebar = document.getElementById("sidebar");
  var backdrop = document.getElementById("drawer-backdrop");

  function setDrawer(open) {
    if (!sidebar || !backdrop) return;
    sidebar.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (menuBtn) menuBtn.addEventListener("click", function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); });
  if (backdrop) backdrop.addEventListener("click", function () { setDrawer(false); });

  var navLinks = document.querySelectorAll(".sidebar .nav-link");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth < 960) setDrawer(false);
    });
  });

  // Copy buttons for code blocks
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-copy-target");
      var el = targetId ? document.getElementById(targetId) : null;
      var text = el ? el.textContent : "";
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          var prev = btn.textContent;
          btn.textContent = "Copied!";
          setTimeout(function () { btn.textContent = prev; }, 1400);
        });
      }
    });
  });

  // Class-41 Kata track filtering
  var chips = document.querySelectorAll(".kata-filter-chip");
  var cards = document.querySelectorAll(".kata-card");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var track = chip.getAttribute("data-track") || "all";
      chips.forEach(function (c) { c.classList.toggle("active", c === chip); });
      cards.forEach(function (card) {
        var cardTrack = card.getAttribute("data-track") || "";
        var show = track === "all" || cardTrack === track;
        card.style.display = show ? "" : "none";
      });
    });
  });

  // 32 Agent Skills category filtering
  var skillChips = document.querySelectorAll(".skill-filter-chip");
  var skillCards = document.querySelectorAll(".skill-card");
  skillChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var cat = chip.getAttribute("data-cat") || "all";
      skillChips.forEach(function (c) { c.classList.toggle("active", c === chip); });
      skillCards.forEach(function (card) {
        var cardCat = card.getAttribute("data-cat") || "";
        var show = cat === "all" || cardCat === cat;
        card.style.display = show ? "" : "none";
      });
    });
  });
})();
