const samples = [
  { id: "sample-001", source: "support", text: "I was charged twice this month and need help getting a refund.", label: null },
  { id: "sample-002", source: "support", text: "The app crashes every time I upload a PDF file.", label: null },
  { id: "sample-003", source: "support", text: "I cannot log in after changing my password.", label: null },
  { id: "sample-004", source: "support", text: "The package tracking page says delivered but I did not receive it.", label: null },
  { id: "sample-005", source: "support", text: "Can someone explain the invoice line items?", label: null }
];

let activeIndex = 0;
let selectedLabel = null;
const activity = [];

function renderQueue() {
  const queue = document.querySelector("#queueList");
  queue.innerHTML = samples.map((sample, index) => `
    <button class="queue-item ${index === activeIndex ? "active" : ""} ${sample.label ? "done" : ""}" data-index="${index}">
      <strong>${sample.id}</strong>
      <span>${sample.label || "unlabeled"}</span>
    </button>
  `).join("");

  document.querySelectorAll(".queue-item").forEach((button) => {
    button.addEventListener("click", () => {
      activeIndex = Number(button.dataset.index);
      selectedLabel = samples[activeIndex].label;
      renderAll();
    });
  });
}

function renderSample() {
  const sample = samples[activeIndex];
  document.querySelector("#sampleId").textContent = sample.id;
  document.querySelector("#sourceTag").textContent = sample.source;
  document.querySelector("#sampleText").textContent = sample.text;
  document.querySelector("#notes").value = "";

  document.querySelectorAll(".label-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.label === selectedLabel);
  });
}

function renderProgress() {
  const done = samples.filter((sample) => sample.label).length;
  const percent = Math.round((done / samples.length) * 100);
  const offset = 314 - (314 * percent) / 100;

  document.querySelector("#progressText").textContent = `${percent}%`;
  document.querySelector("#doneCount").textContent = done;
  document.querySelector("#remainingCount").textContent = samples.length - done;
  document.querySelector("#progressCircle").style.strokeDashoffset = offset;
}

function renderActivity() {
  const log = document.querySelector("#activityLog");
  log.innerHTML = activity.slice(-5).reverse().map((item) => `
    <div class="activity-item">${item}</div>
  `).join("");
}

function renderAll() {
  renderQueue();
  renderSample();
  renderProgress();
  renderActivity();
}

document.querySelectorAll(".label-btn").forEach((button) => {
  button.addEventListener("click", () => {
    selectedLabel = button.dataset.label;
    renderSample();
  });
});

document.querySelector("#saveBtn").addEventListener("click", () => {
  if (!selectedLabel) return;
  samples[activeIndex].label = selectedLabel;
  activity.push(`${samples[activeIndex].id} labeled as ${selectedLabel}`);
  activeIndex = Math.min(activeIndex + 1, samples.length - 1);
  selectedLabel = samples[activeIndex].label;
  renderAll();
});

document.querySelector("#skipBtn").addEventListener("click", () => {
  activity.push(`${samples[activeIndex].id} skipped`);
  activeIndex = (activeIndex + 1) % samples.length;
  selectedLabel = samples[activeIndex].label;
  renderAll();
});

document.querySelector("#confidence").addEventListener("input", (event) => {
  document.querySelector("#confidenceText").textContent = `${event.target.value}%`;
});

renderAll();

