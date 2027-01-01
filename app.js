(function () {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js");
  }
  var KEY = "incentiviperte-app-invito";
  var TRENTA_GIORNI = 30 * 24 * 60 * 60 * 1000;
  var box = document.getElementById("invito-app");
  if (!box) return;
  var deferred = null;
  function chiuso() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return false;
      var quando = Number(raw);
      if (!quando) return false;
      return Date.now() - quando < TRENTA_GIORNI;
    } catch (err) {
      return false;
    }
  }
  function salvaChiusura() {
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch (err) {}
  }
  function dispositivoIos() {
    var ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/.test(ua)) return true;
    return /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  }
  function giaApp() {
    if (navigator.standalone === true) return true;
    try {
      return window.matchMedia("(display-mode: standalone)").matches;
    } catch (err) {
      return false;
    }
  }
  function mostraIos() {
    var standard = box.querySelector("[data-invito-std]");
    var istruzioni = box.querySelector("[data-invito-ios]");
    var installa = box.querySelector("[data-installa]");
    if (standard) standard.hidden = true;
    if (istruzioni) istruzioni.hidden = false;
    if (installa) installa.hidden = true;
    box.hidden = false;
  }
  if (dispositivoIos() && !giaApp() && !chiuso()) mostraIos();
  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    if (dispositivoIos()) return;
    deferred = ev;
    if (!chiuso()) box.hidden = false;
  });
  var installa = box.querySelector("[data-installa]");
  var chiudi = box.querySelector("[data-chiudi]");
  if (installa) {
    installa.addEventListener("click", function () {
      if (!deferred) return;
      deferred.prompt();
      deferred.userChoice.finally(function () {
        box.hidden = true;
        deferred = null;
      });
    });
  }
  if (chiudi) {
    chiudi.addEventListener("click", function () {
      box.hidden = true;
      salvaChiusura();
    });
  }
})();
