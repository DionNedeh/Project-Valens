(() => {
  "use strict";
  const cards = Array.from(document.querySelectorAll(".echo-card"));
  const gateStep = document.getElementById("gate-step");
  const gate = document.getElementById("gate-card");
  const showAll = document.getElementById("show-trail");
  const reset = document.getElementById("reset-trail");
  const status = document.getElementById("trail-status");

  function traceCard(card) {
    card.dataset.traced = "";
    reset.hidden = false;
    if (gateStep.hidden && cards.every(item => item.hasAttribute("data-traced"))) {
      gateStep.hidden = false;
      status.textContent = "The trail leads to one memory. The gate notice is ready below.";
    }
  }

  for (const card of cards) {
    card.addEventListener("toggle", () => {
      if (card.open) traceCard(card);
    });
  }
  showAll.addEventListener("click", () => {
    for (const card of cards) {
      card.open = true;
      traceCard(card);
    }
    gate.open = true;
    status.textContent = "The whole trail is open, including the gate notice.";
    cards[0].querySelector("summary").focus();
  });
  reset.addEventListener("click", () => {
    for (const card of cards) {
      card.open = false;
      delete card.dataset.traced;
    }
    gate.open = false;
    gateStep.hidden = true;
    reset.hidden = true;
    status.textContent = "Trail reset.";
    cards[0].querySelector("summary").focus();
  });

  gateStep.hidden = true;
  for (const card of cards) {
    if (card.open) traceCard(card);
  }
  showAll.hidden = false;
})();
