const terminalOutput = document.getElementById("terminalOutput");
const triggerSequenceButton = document.getElementById("triggerSequence");
const shuffleFieldsButton = document.getElementById("shuffleFields");
const fieldGrid = document.getElementById("fieldGrid");
const prankForm = document.getElementById("prankForm");
const formNote = document.getElementById("formNote");

const signalValue = document.getElementById("signalValue");
const firewallValue = document.getElementById("firewallValue");
const traceValue = document.getElementById("traceValue");
const signalMeter = document.getElementById("signalMeter");
const firewallMeter = document.getElementById("firewallMeter");
const traceMeter = document.getElementById("traceMeter");

const fakeLines = [
  { text: "[boot] Synix cinematic kernel online", type: "" },
  { text: "[scan] mapping phantom relay tunnels", type: "" },
  { text: "[trace] echo lattice synchronized", type: "" },
  { text: "[alert] decoy firewall reports harmless anomaly", type: "alert" },
  { text: "[mask] signature drift re-rendered", type: "" },
  { text: "[prank] interface is visual only - no real systems contacted", type: "danger" }
];

const formMessages = [
  "Fake breach animation injected. Still completely harmless.",
  "Decoy payload staged. Nothing real happened.",
  "Simulation rerouted into prank mode. Zero data touched."
];

function addTerminalLine(text, type = "") {
  const line = document.createElement("div");
  line.className = `terminal-line ${type}`.trim();
  line.textContent = text;
  terminalOutput.prepend(line);

  while (terminalOutput.children.length > 9) {
    terminalOutput.removeChild(terminalOutput.lastElementChild);
  }
}

function playBootSequence() {
  fakeLines.forEach((line, index) => {
    window.setTimeout(() => addTerminalLine(line.text, line.type), index * 350);
  });
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function animateMetrics() {
  const signal = randomInt(74, 99);
  const firewall = randomInt(78, 96);
  const trace = randomInt(7, 27);

  signalValue.textContent = `${signal}%`;
  firewallValue.textContent = firewall > 90 ? "FORTIFIED" : "LOCKED";
  traceValue.textContent = `${trace} ms`;

  signalMeter.style.width = `${signal}%`;
  firewallMeter.style.width = `${firewall}%`;
  traceMeter.style.width = `${Math.max(18, 100 - trace * 2)}%`;
}

function shuffleFieldStates() {
  const chips = [...fieldGrid.querySelectorAll(".field-chip")];
  chips.forEach((chip, index) => {
    const active = Math.random() > 0.45;
    window.setTimeout(() => {
      chip.classList.toggle("active", active);
    }, index * 80);
  });

  addTerminalLine(`[grid] module states shuffled :: ${new Date().toLocaleTimeString()}`, "alert");
}

triggerSequenceButton.addEventListener("click", () => {
  playBootSequence();
  animateMetrics();
});

shuffleFieldsButton.addEventListener("click", shuffleFieldStates);

fieldGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".field-chip");

  if (!button) {
    return;
  }

  button.classList.toggle("active");
  addTerminalLine(`[module] ${button.textContent} toggled in demo mode`);
});

prankForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(prankForm);
  const alias = data.get("alias") || "anonymous";
  const mission = data.get("mission") || "UNTITLED";
  const level = data.get("level");

  addTerminalLine(`[alias] ${alias} authorized for ${mission}`, "alert");
  addTerminalLine(`[access] level set to ${level} :: simulation only`);
  addTerminalLine("[warning] dramatic visuals engaged - no real intrusion possible", "danger");

  formNote.textContent = formMessages[randomInt(0, formMessages.length - 1)];
  animateMetrics();
  prankForm.reset();
});

playBootSequence();
animateMetrics();
shuffleFieldStates();
window.setInterval(animateMetrics, 2600);
window.setInterval(() => {
  const ambientLines = [
    "[sync] holographic packets dissolving",
    "[watch] ghost proxy heartbeat stable",
    "[veil] fake shell resonance climbing",
    "[safe] simulation loop intact"
  ];
  addTerminalLine(ambientLines[randomInt(0, ambientLines.length - 1)]);
}, 2400);
