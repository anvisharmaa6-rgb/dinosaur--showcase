const DINOSAURS = [
  {
    id: "coelophysis",
    name: "Coelophysis",
    era: "Triassic",
    diet: "Carnivore",
    power: 68,
    specialty: "Fast pack hunter",
    theme: {
      bgRadial: "radial-gradient(circle at 30% 30%, #ff9f43, #1f1b24 72%)",
      accent: "#ff9f43",
      cardTint: "rgba(255, 159, 67, 0.14)"
    }
  },
  {
    id: "brachiosaurus",
    name: "Brachiosaurus",
    era: "Jurassic",
    diet: "Herbivore",
    power: 86,
    specialty: "High-canopy reach",
    theme: {
      bgRadial: "radial-gradient(circle at 65% 28%, #10ac84, #122226 74%)",
      accent: "#1dd1a1",
      cardTint: "rgba(29, 209, 161, 0.14)"
    }
  },
  {
    id: "tyrannosaurus-rex",
    name: "Tyrannosaurus Rex",
    era: "Cretaceous",
    diet: "Carnivore",
    power: 98,
    specialty: "Apex bite force",
    theme: {
      bgRadial: "radial-gradient(circle at 50% 35%, #ee5253, #1a1118 72%)",
      accent: "#ff6b6b",
      cardTint: "rgba(255, 107, 107, 0.15)"
    }
  }
];

const state = {
  era: "All",
  speciesId: DINOSAURS[0].id
};

const eraNavEl = document.getElementById("era-nav");
const speciesListEl = document.getElementById("species-list");
const stageEl = document.getElementById("stage");

function getEras() {
  return ["All", ...new Set(DINOSAURS.map((dino) => dino.era))];
}

function getFilteredSpecies() {
  if (state.era === "All") return DINOSAURS;
  return DINOSAURS.filter((dino) => dino.era === state.era);
}

function applyTheme(dino) {
  const root = document.documentElement;
  root.style.setProperty("--bg-radial", dino.theme.bgRadial);
  root.style.setProperty("--accent", dino.theme.accent);
  root.style.setProperty("--card-tint", dino.theme.cardTint);
  document.body.dataset.era = dino.era.toLowerCase();
  document.body.dataset.species = dino.id;
}

function renderEras() {
  if (!eraNavEl) return;
  eraNavEl.innerHTML = "";

  getEras().forEach((era) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = era;
    btn.dataset.era = era.toLowerCase();
    btn.className = state.era === era ? "is-active" : "";
    btn.addEventListener("click", () => switchEra(era));
    eraNavEl.appendChild(btn);
  });
}

function renderSpecies() {
  if (!speciesListEl) return;
  speciesListEl.innerHTML = "";

  const list = getFilteredSpecies();
  if (!list.some((dino) => dino.id === state.speciesId) && list.length > 0) {
    state.speciesId = list[0].id;
  }

  list.forEach((dino) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = dino.name;
    btn.dataset.species = dino.id;
    btn.className = state.speciesId === dino.id ? "is-active" : "";
    btn.addEventListener("click", () => switchDino(dino.id));
    speciesListEl.appendChild(btn);
  });
}

function renderStage() {
  if (!stageEl) return;
  const dino = DINOSAURS.find((item) => item.id === state.speciesId) || DINOSAURS[0];
  if (!dino) {
    stageEl.innerHTML = "<p>No species found.</p>";
    return;
  }

  applyTheme(dino);

  stageEl.innerHTML = `
    <article class="dino-card" data-era="${dino.era.toLowerCase()}" data-species="${dino.id}">
      <img src="assets/dinos/${dino.id}.png" alt="${dino.name}" onerror="this.style.display='none'" />
      <h2>${dino.name}</h2>
      <p><strong>Era:</strong> ${dino.era} | <strong>Diet:</strong> ${dino.diet}</p>
      <p><strong>Specialty:</strong> ${dino.specialty}</p>
      <div class="power-meter" style="--power: ${dino.power}%">
        <span>Power: ${dino.power}/100</span>
        <div class="power-bar"><i></i></div>
      </div>
    </article>
  `;
}

function switchEra(era) {
  state.era = era;
  const filtered = getFilteredSpecies();
  if (filtered.length > 0 && !filtered.some((dino) => dino.id === state.speciesId)) {
    state.speciesId = filtered[0].id;
  }
  renderEras();
  renderSpecies();
  renderStage();
}

function switchDino(id) {
  const exists = DINOSAURS.some((dino) => dino.id === id);
  state.speciesId = exists ? id : DINOSAURS[0].id;
  renderSpecies();
  renderStage();
}

window.DinoApp = {
  state,
  switchEra,
  switchDino
};

renderEras();
renderSpecies();
renderStage();
