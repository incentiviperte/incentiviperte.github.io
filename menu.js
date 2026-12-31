(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-sottomenu]"));
  if (!buttons.length) return;

  function pannello(btn) {
    return document.getElementById(btn.getAttribute("aria-controls"));
  }

  function aperto(btn) {
    return btn.getAttribute("aria-expanded") === "true";
  }

  function chiudi(btn, ripristina) {
    var panel = pannello(btn);
    btn.setAttribute("aria-expanded", "false");
    if (panel) panel.hidden = true;
    if (ripristina) btn.focus();
  }

  function apri(btn) {
    buttons.forEach(function (altro) {
      if (altro !== btn) chiudi(altro, false);
    });
    var panel = pannello(btn);
    btn.setAttribute("aria-expanded", "true");
    if (panel) panel.hidden = false;
  }

  buttons.forEach(function (btn) {
    if (!pannello(btn)) return;
    btn.addEventListener("click", function () {
      if (aperto(btn)) chiudi(btn, false);
      else apri(btn);
    });
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Escape") return;
    buttons.forEach(function (btn) {
      if (aperto(btn)) {
        ev.preventDefault();
        chiudi(btn, true);
      }
    });
  });

  document.addEventListener("click", function (ev) {
    buttons.forEach(function (btn) {
      if (aperto(btn) && !btn.parentElement.contains(ev.target)) chiudi(btn, false);
    });
  });

  document.addEventListener("focusin", function (ev) {
    buttons.forEach(function (btn) {
      if (aperto(btn) && !btn.parentElement.contains(ev.target)) chiudi(btn, false);
    });
  });
})();
