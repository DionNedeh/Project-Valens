(() => {
  "use strict";

  const kinds = {
    said: "Already said",
    added: "Added",
    sure: "Sounds more sure"
  };
  const marks = Array.from(document.querySelectorAll("#as-text [data-mark]"));
  const reply = document.getElementById("reply-line");
  const quote = document.getElementById("reply-quote");
  const note = document.getElementById("note-text");
  const progress = document.getElementById("progress");
  const showAll = document.getElementById("show-all");
  const reset = document.getElementById("reset");
  const follow = document.getElementById("follow");
  const followTitle = document.getElementById("follow-title");
  const asText = document.getElementById("as-text");
  const chips = document.getElementById("chips");
  const opening = "Open any phrase. Each one shows one way to mark it. There is no score.";

  if (!reply || !quote || !note || !progress || !showAll || !reset || !follow || !asText || !chips) {
    return;
  }
  if (marks.length === 0 || marks.some((mark) => !kinds[mark.dataset.mark] || !mark.querySelector(".plain-phrase") || !mark.querySelector(".plain-note"))) {
    return;
  }

  const normalize = (text) => text.replace(/\s+/g, " ").trim();
  const phrases = marks.map((mark) => normalize(mark.querySelector(".plain-phrase").textContent));
  if (phrases.join(" ") !== normalize(quote.textContent)) {
    return;
  }

  const buttons = marks.map((mark, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.dataset.mark = mark.dataset.mark;
    button.dataset.note = normalize(mark.querySelector(".plain-note").textContent);
    button.setAttribute("aria-pressed", "false");
    const words = document.createElement("span");
    words.className = "chip-words";
    words.textContent = phrases[index];
    const kind = document.createElement("span");
    kind.className = "chip-kind";
    kind.hidden = true;
    kind.textContent = kinds[mark.dataset.mark];
    button.append(words, kind);
    return button;
  });
  reply.append(...buttons);

  const opened = () => buttons.filter((button) => button.getAttribute("aria-pressed") === "true").length;

  function announce(text) {
    const next = text === note.textContent ? text + "\u200b" : text;
    note.textContent = next;
  }

  function renderProgress() {
    const count = opened();
    progress.textContent = count + " of " + buttons.length + " phrases open. You can stop whenever you like.";
    reset.hidden = count === 0;
    showAll.hidden = count === buttons.length;
  }

  function revealFollow(moveFocus) {
    const already = !follow.classList.contains("is-held");
    follow.classList.remove("is-held");
    follow.classList.add("is-open");
    if (moveFocus && !already) followTitle.focus({ focusVisible: true });
  }

  function markOpen(button) {
    button.setAttribute("aria-pressed", "true");
    button.classList.add("is-open");
    button.querySelector(".chip-kind").hidden = false;
  }

  function openOne(button, moveFocusWhenDone) {
    markOpen(button);
    const done = opened() === buttons.length;
    let text = button.dataset.note;
    if (done) {
      text += " All " + buttons.length + " phrases are open. The next line is below.";
      revealFollow(moveFocusWhenDone);
    }
    announce(text);
    renderProgress();
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => openOne(button, false));
  });

  reply.addEventListener("keydown", (event) => {
    const index = buttons.indexOf(document.activeElement);
    if (index < 0) return;
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    if (next < 0 || next >= buttons.length || next === index) return;
    event.preventDefault();
    buttons[next].focus();
  });

  showAll.addEventListener("click", () => {
    buttons.forEach(markOpen);
    revealFollow(true);
    announce("Every phrase is marked. The next line in the example is below.");
    renderProgress();
  });

  reset.addEventListener("click", () => {
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", "false");
      button.classList.remove("is-open");
      button.querySelector(".chip-kind").hidden = true;
    });
    follow.classList.add("is-held");
    follow.classList.remove("is-open");
    announce(opening);
    renderProgress();
    buttons[0].focus({ focusVisible: true });
  });

  let printState = null;
  window.addEventListener("beforeprint", () => {
    printState = { open: asText.open, held: follow.classList.contains("is-held") };
    asText.open = true;
    follow.classList.remove("is-held");
  });
  window.addEventListener("afterprint", () => {
    if (!printState) return;
    asText.open = printState.open;
    if (printState.held) follow.classList.add("is-held");
    printState = null;
  });

  chips.after(follow);
  follow.classList.add("is-held");
  asText.open = false;
  renderProgress();
  document.body.classList.add("is-ready");
})();
