const CATEGORY_LABELS = {
  figures: "Figures & Data",
  cases: "Recent Cases",
  vulnerabilities: "Vulnerabilities",
  actors: "Key Actors",
  capacities: "Municipal Capacities",
  industry50: "Industry 5.0"
};

const MURAL_CARDS = [
  {
    cat: "figures",
    metric: "1.32M Residents",
    title: "Metropolitan Exposure & Hydrometeorological Profile",
    body: "Barranquilla concentrates over 1.32 million district residents (2.3M metro) across steep urban slopes draining to the Magdalena River and Ciénaga de Mallorquín, facing 80–120 mm convective storm bursts.",
    source: "Source: PMGRD Barranquilla & IDEAM"
  },
  {
    cat: "figures",
    metric: "30+ Channels",
    title: "Urban Arroyo Flash-Flood Footprint",
    body: "More than 30 urban arroyos cut across residential and commercial arteries during April–November rainy peaks, disrupting over 50 intersections when uncanalized basins overflow.",
    source: "Source: District Risk Management Office (OGRD)"
  },
  {
    cat: "figures",
    metric: ">80% Climate-Linked",
    title: "National Policy Risk Alignment (CONPES 4058)",
    body: "Over 80% of recorded Colombian disasters are hydrometeorological, prompting CONPES 4058 to mandate municipal climate-adaptation investments and preventive logistics.",
    source: "Source: DNP CONPES 4058 (2021)"
  },
  {
    cat: "cases",
    metric: "Flash Floods",
    title: "Arroyos de la Calle 84, Carrera 21 & Arroyo León",
    body: "High-velocity urban torrents historically swept vehicles and severed ambulance corridors in North, Southwest, and Southeast districts prior to staged underground canalization.",
    source: "Source: Barranquilla PMGRD / Local Press"
  },
  {
    cat: "cases",
    metric: "Riverine Surge",
    title: "Magdalena River & Las Flores Backwater Flooding",
    body: "During ENSO (La Niña) cycles, rising Magdalena River levels and Ciénaga de Mallorquín backflows inundate riverside fishing communities and low-lying warehouses.",
    source: "Source: IDEAM & CRA Hydrological Bulletins"
  },
  {
    cat: "cases",
    metric: "Windstorms",
    title: "Caribbean Tropical Squalls & Vendavales (2022–2025)",
    body: "Sudden convective wind gusts damage roofs, power distribution lines, and cold-chain clinics across Suroccidente and Suroriente wards, requiring rapid shelter kit deployment.",
    source: "Source: OGRD Emergency Reports"
  },
  {
    cat: "vulnerabilities",
    metric: "Physical",
    title: "High Urban Imperviousness & Steep Slope Runoff",
    body: "Dense asphalt paving eliminates natural infiltration while steep gradients accelerate surface runoff velocity toward the Magdalena River within 15–25 minutes of heavy rain.",
    source: "Source: Barranquilla POT & PMGRD"
  },
  {
    cat: "vulnerabilities",
    metric: "Environmental",
    title: "Solid Waste Clogging Drainage & Storm Sewers",
    body: "Improper solid waste disposal in open channels obstructs drainage culverts, triggering localized flash backflows even during moderate rainfall events.",
    source: "Source: CRA & District Infrastructure Agency (ADI)"
  },
  {
    cat: "vulnerabilities",
    metric: "Socio-Spatial",
    title: "Informal Settlements & Last-Mile Severance",
    body: "Low-income households on unstable hillsides and floodplains suffer disproportionate asset loss and lack real-time household-level early warning alerts.",
    source: "Source: WEF Global Risks (2024) & PNGRD (2024)"
  },
  {
    cat: "actors",
    metric: "Governance",
    title: "CDGRD, OGRD & National UNGRD Articulation",
    body: "Under Law 1523 of 2012, the Mayor chairs the District Risk Council (CDGRD), supported operationally by OGRD and nationally by UNGRD for co-financing and calamity response.",
    source: "Source: Law 1523/2012 & PNGRD 2024–2030"
  },
  {
    cat: "actors",
    metric: "Scientific",
    title: "CRA, IDEAM & DIMAR Early Warning Network",
    body: "Regional environmental authority (CRA), national meteorological agency (IDEAM), and maritime authority (DIMAR) supply rainfall, river-gauge, and coastal surge forecasts.",
    source: "Source: SNGRD Technical Committee"
  },
  {
    cat: "actors",
    metric: "Operations & Community",
    title: "First Responders, Port Logistics & JAC Brigades",
    body: "Firefighters, Civil Defense, Red Cross, PONALSAR, Port/Airport operators, and neighborhood Juntas de Acción Comunal (JAC) execute search, rescue, and last-mile relief.",
    source: "Source: Barranquilla ERE & Community Plans"
  },
  {
    cat: "capacities",
    metric: "Planning",
    title: "PMGRD, ERE, PMU & EDAN Institutional Protocols",
    body: "Barranquilla maintains an updated PMGRD, Emergency Response Strategy (ERE), Unified Command Post (PMU) activation workflows, and trained EDAN damage-assessment teams.",
    source: "Source: OGRD Barranquilla"
  },
  {
    cat: "capacities",
    metric: "Finance & Works",
    title: "FDGRD & Staged Arroyo Canalization Infrastructure",
    body: "The District Risk Management Fund (FDGRD) and municipal bonds financed major underground hydraulic tunnels across priority arroyos, proving strong civil-engineering capacity.",
    source: "Source: District Development Plan"
  },
  {
    cat: "capacities",
    metric: "Logistics Hub",
    title: "Tri-Modal Maritime, Fluvial & Air Cargo Capacity",
    body: "Sociedad Portuaria de Barranquilla, Magdalena fluvial barges, and Ernesto Cortissoz International Airport position the city as Northern Colombia's premier relief hub.",
    source: "Source: Colombian Logistics Capacity Profile"
  },
  {
    cat: "industry50",
    metric: "Human-Centric IoT",
    title: "Ultrasonic Arroyo Sensors + Community JAC Alerts",
    body: "Low-cost IoT water-level gauges on uncanalized arroyos trigger automated geo-targeted SMS/WhatsApp sirens co-managed with neighborhood JAC leaders.",
    source: "Source: Industry 5.0 Human-Centric Resilience"
  },
  {
    cat: "industry50",
    metric: "IoT + Blockchain",
    title: "Transparent Humanitarian Kit Traceability",
    body: "Integrating IoT warehouse sensors with permissioned Blockchain smart contracts (Arias-Aranda et al., 2021) prevents relief diversion and confirms equitable last-mile delivery.",
    source: "Source: Arias-Aranda et al. (2021)"
  },
  {
    cat: "industry50",
    metric: "AI & Cobots",
    title: "Urban Flood Digital Twin & Collaborative EDAN Drones",
    body: "AI flood routing predicts impassable streets in real time for ambulances while human-guided UAVs execute rapid post-storm EDAN mapping and emergency medical drops.",
    source: "Source: Macias Moreira (2023) & WEF (2024)"
  }
];

const STORAGE_KEY = "barranquilla_mural_custom_cards_v1";

function loadCustomCards() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCustomCards(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors in restricted modes
  }
}

let activeCategory = "all";
let searchQuery = "";

function renderCards() {
  const grid = document.getElementById("muralGrid");
  const allCards = [...MURAL_CARDS, ...loadCustomCards()];

  const filtered = allCards.filter((c) => {
    const catOk = activeCategory === "all" || c.cat === activeCategory;
    const text = `${c.title} ${c.body} ${c.source} ${c.metric}`.toLowerCase();
    const qOk = !searchQuery || text.includes(searchQuery);
    return catOk && qOk;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="mural-card"><h3>No matching mural cards</h3><p>Clear your search filter or switch categories.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (c) => `
      <article class="mural-card">
        <div class="card-head">
          <span class="pill pill-${c.cat}">${CATEGORY_LABELS[c.cat] || c.cat}</span>
          <span class="card-metric">${c.metric}</span>
        </div>
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.body)}</p>
        <div class="card-source">${escapeHtml(c.source)}</div>
      </article>`
    )
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.cat;
    renderCards();
  });
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderCards();
});

document.getElementById("noteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const cat = document.getElementById("noteCat").value;
  const title = document.getElementById("noteTitle").value.trim();
  const body = document.getElementById("noteBody").value.trim();
  if (!title || !body) return;

  const custom = loadCustomCards();
  custom.push({
    cat,
    metric: "Pinned Note",
    title,
    body,
    source: "Added interactively on Web 2.0 Mural"
  });
  saveCustomCards(custom);
  e.target.reset();
  renderCards();
});

renderCards();
