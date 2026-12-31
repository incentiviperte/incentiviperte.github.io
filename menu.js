(function () {
  var btn = document.querySelector("[data-sottomenu]");
  if (!btn) return;
  var panel = document.getElementById(btn.getAttribute("aria-controls"));
  if (!panel) return;
  var box = btn.parentElement;

  function aperto() {
    return btn.getAttribute("aria-expanded") === "true";
  }

  function apri() {
    btn.setAttribute("aria-expanded", "true");
    panel.hidden = false;
  }

  function chiudi(ripristina) {
    btn.setAttribute("aria-expanded", "false");
    panel.hidden = true;
    if (ripristina) btn.focus();
  }

  btn.addEventListener("click", function () {
    if (aperto()) chiudi(false);
    else apri();
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && aperto()) {
      ev.preventDefault();
      chiudi(true);
    }
  });

  document.addEventListener("click", function (ev) {
    if (aperto() && !box.contains(ev.target)) chiudi(false);
  });

  document.addEventListener("focusin", function (ev) {
    if (aperto() && !box.contains(ev.target)) chiudi(false);
  });
})();
