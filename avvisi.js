(function () {
  var form = document.getElementById("avvisi-form");
  var stato = document.getElementById("avvisi-stato");
  if (!form || !stato || !window.fetch || !window.FormData) return;

  var bottone = form.querySelector('button[type="submit"]');
  var ok = "Grazie! Controlla la tua casella email e clicca il link di conferma per completare l'iscrizione.";
  var errore = "L'iscrizione non è partita. Riprova, oppure scrivi a incentiviperte.team@gmail.com.";

  function mostra(testo) {
    stato.hidden = false;
    stato.textContent = testo;
  }

  form.addEventListener("submit", function (ev) {
    if (!form.checkValidity()) return;
    ev.preventDefault();
    if (bottone) bottone.disabled = true;
    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      credentials: "omit"
    })
      .then(function (risposta) {
        return risposta.json();
      })
      .then(function (corpo) {
        if (corpo && corpo.success) {
          mostra(ok);
          form.reset();
        } else {
          mostra((corpo && corpo.message) || errore);
        }
        if (bottone) bottone.disabled = false;
      })
      .catch(function () {
        if (bottone) bottone.disabled = false;
        form.submit();
      });
  });
})();
