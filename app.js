(function () {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js");
  }
  var KEY = "incentiviperte-app-invito";
  var box = document.getElementById("invito-app");
  if (!box) return;
  var deferred = null;
  function chiuso() {
    try {
      return localStorage.getItem(KEY) === "1";
    } catch (err) {
      return false;
    }
  }
  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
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
      try {
        localStorage.setItem(KEY, "1");
      } catch (err) {}
    });
  }
})();
