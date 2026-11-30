const PILLARS = [
  { id: "figures", num: "01", label: "Figures & Data", short: "Figures" },
  { id: "cases", num: "02", label: "Recent Cases", short: "Cases" },
  { id: "vulnerabilities", num: "03", label: "Vulnerabilities", short: "Vulnerabilities" },
  { id: "actors", num: "04", label: "Key Actors", short: "Actors" },
  { id: "capacities", num: "05", label: "Municipal Capacities", short: "Capacities" },
  { id: "industry50", num: "06", label: "Industry 5.0", short: "Industry 5.0" }
];

const HAZARDS = [
  { id: "arroyos", label: "Urban Arroyos", score: 9.2, color: "#b45309", keywords: ["arroyo", "flash", "runoff", "drainage", "storm"] },
  { id: "river", label: "Magdalena Surge", score: 7.6, color: "#0f3d6e", keywords: ["magdalena", "river", "flores", "surge", "nina"] },
  { id: "wind", label: "Tropical Squalls", score: 7.1, color: "#475569", keywords: ["wind", "vendaval", "squall", "roof", "power"] },
  { id: "coastal", label: "Coastal Erosion", score: 6.2, color: "#1e6f5c", keywords: ["caribbean", "coastal", "mallorquin", "dimar"] },
  { id: "hazmat", label: "Port & Logistics", score: 5.4, color: "#78716c", keywords: ["port", "airport", "cargo", "hub", "blockchain"] }
];

const BASE_CARDS = [
  {
    id: "fig-1",
    cat: "figures",
    metric: "1.32M District",
    title: "Metropolitan Exposure & Delta Geography",
    body: "Barranquilla concentrates 1.32M district residents (2.3M metro) across steep urban slopes draining toward the Magdalena River and Ciénaga de Mallorquín, facing 80–120 mm convective rain bursts.",
    logistics: "High population density along steep drainage corridors demands pre-positioned decentralized relief hubs rather than a single central depot.",
    source: "PMGRD Barranquilla · IDEAM"
  },
  {
    id: "fig-2",
    cat: "figures",
    metric: "30+ Channels",
    title: "Urban Arroyo Flash-Flood Footprint",
    body: "More than 30 urban arroyos dissect commercial and residential arteries between April and November, cutting across 50+ critical intersections during peak convective storms.",
    logistics: "Sudden flash-flood severance breaks ambulance and last-mile delivery windows for 45–90 minutes per storm event.",
    source: "OGRD Barranquilla"
  },
  {
    id: "fig-3",
    cat: "figures",
    metric: ">80% Hydromet",
    title: "National Climate-Risk Alignment",
    body: "Over 80% of Colombia's recorded disasters stem from hydrometeorological events, driving CONPES 4058 mandates for municipal climate-variability adaptation.",
    logistics: "Unlocks national co-financing for predictive early-warning telemetry and storm-resilient urban supply corridors.",
    source: "DNP CONPES 4058 (2021)"
  },
  {
    id: "cas-1",
    cat: "cases",
    metric: "Flash Flood",
    title: "Arroyos de la Calle 84, Carrera 21 & Arroyo León",
    body: "High-velocity urban torrents historically swept vehicles and isolated northern and southwestern wards prior to staged underground storm-drainage canalization.",
    logistics: "Demonstrates how structural engineering works lower direct fatalities while uncanalized peripheral basins remain vulnerable.",
    source: "Barranquilla PMGRD"
  },
  {
    id: "cas-2",
    cat: "cases",
    metric: "Riverine Surge",
    title: "Magdalena River & Las Flores Flooding",
    body: "During ENSO (La Niña) peaks, Magdalena River discharge and Ciénaga de Mallorquín backwaters inundate riverside fishing settlements and low-lying port access roads.",
    logistics: "Requires shallow-draft fluvial contingency routing and waterproofed emergency food/hygiene staging.",
    source: "IDEAM · CRA Bulletins"
  },
  {
    id: "cas-3",
    cat: "cases",
    metric: "2022–2025",
    title: "Caribbean Tropical Squalls & Vendavales",
    body: "Convective wind gusts damage roofs, electrical feeders, and health clinics across Suroccidente and Suroriente neighborhoods, generating rapid shelter-kit demand.",
    logistics: "Power outages compromise vaccine cold-chain storage, underscoring the need for solar shelter microgrids.",
    source: "OGRD Emergency Logs"
  },
  {
    id: "vul-1",
    cat: "vulnerabilities",
    metric: "Physical",
    title: "Urban Imperviousness & Steep Runoff",
    body: "Dense asphalt coverage eliminates natural infiltration while steep gradients accelerate surface runoff velocity toward the Magdalena River within 15–25 minutes.",
    logistics: "Short concentration times leave almost zero margin for manual road-closure warnings without automated sensors.",
    source: "Barranquilla POT · PMGRD"
  },
  {
    id: "vul-2",
    cat: "vulnerabilities",
    metric: "Environmental",
    title: "Solid Waste Obstruction in Culverts",
    body: "Improper solid waste disposal in open channels blocks storm-drainage grates, triggering localized flash backflows even during moderate rainfall.",
    logistics: "Preventive sanitation telemetry directly protects downstream last-mile transport corridors.",
    source: "CRA · ADI"
  },
  {
    id: "vul-3",
    cat: "vulnerabilities",
    metric: "Socio-Spatial",
    title: "Informal Settlements & Alert Gaps",
    body: "Low-income households on unstable hillsides and floodplains face compounded asset losses and lack direct household-level early warnings.",
    logistics: "Validates WEF (2024) findings that extreme weather disproportionately disrupts vulnerable communities and basic services.",
    source: "WEF (2024) · PNGRD (2024)"
  },
  {
    id: "act-1",
    cat: "actors",
    metric: "Governance",
    title: "CDGRD, OGRD & National UNGRD",
    body: "Under Law 1523 of 2012 (Art. 14), the Mayor chairs the District Risk Council (CDGRD), executed operationally by OGRD and linked nationally to UNGRD.",
    logistics: "Establishes unified legal authority to activate emergency procurement and inter-agency resource mobilization.",
    source: "Law 1523/2012 · PNGRD 2024"
  },
  {
    id: "act-2",
    cat: "actors",
    metric: "Scientific",
    title: "CRA, IDEAM & DIMAR Alert Network",
    body: "Regional environmental authority (CRA), IDEAM, and maritime authority (DIMAR) generate real-time precipitation, river-gauge, and coastal surge advisories.",
    logistics: "Provides the upstream meteorological data feeds required to drive predictive flood-routing algorithms.",
    source: "SNGRD Technical Committee"
  },
  {
    id: "act-3",
    cat: "actors",
    metric: "Response & JAC",
    title: "First Responders, Port Hub & JAC Brigades",
    body: "Firefighters, Civil Defense, Red Cross, PONALSAR, Port/Airport operators, and Juntas de Acción Comunal (JAC) execute rescue and neighborhood relief.",
    logistics: "Combining military/port heavy assets with trusted JAC community leaders eliminates last-mile distribution friction.",
    source: "Barranquilla ERE"
  },
  {
    id: "cap-1",
    cat: "capacities",
    metric: "Protocols",
    title: "PMGRD, ERE, PMU & EDAN Teams",
    body: "Barranquilla maintains an updated District Risk Plan (PMGRD), Emergency Response Strategy (ERE), Unified Command Post (PMU), and trained EDAN assessors.",
    logistics: "Digitizing paper EDAN forms cuts post-storm needs consolidation from days to under two hours.",
    source: "OGRD Barranquilla"
  },
  {
    id: "cap-2",
    cat: "capacities",
    metric: "Finance & Works",
    title: "FDGRD & Canalization Infrastructure",
    body: "The District Risk Fund (FDGRD) and municipal investment sustained multi-phase underground hydraulic tunnels across priority arroyos.",
    logistics: "Demonstrates proven municipal fiscal capacity to co-finance Wave-1 Industry 5.0 resilience upgrades.",
    source: "District Development Plan"
  },
  {
    id: "cap-3",
    cat: "capacities",
    metric: "Tri-Modal Hub",
    title: "Maritime, Fluvial & Air Cargo Assets",
    body: "Sociedad Portuaria de Barranquilla, Magdalena fluvial barges, and Ernesto Cortissoz Airport anchor Northern Colombia's emergency staging capacity.",
    logistics: "Enables redundant air-river-maritime relief inflows when Andean terrestrial highways experience closures.",
    source: "Colombia Logistics Profile"
  },
  {
    id: "ind-1",
    cat: "industry50",
    metric: "Wave 1 · IoT",
    title: "Ultrasonic Arroyo Sensors + JAC Alerts",
    body: "Low-cost ultrasonic depth gauges along uncanalized arroyos trigger automated geo-targeted WhatsApp/SMS sirens co-managed by JAC neighborhood leaders.",
    logistics: "Exemplifies Industry 5.0 by pairing real-time IoT telemetry with human community leadership at the barrio level.",
    source: "Industry 5.0 Action Plan"
  },
  {
    id: "ind-2",
    cat: "industry50",
    metric: "Wave 1 · Ledger",
    title: "IoT + Blockchain Relief Traceability",
    body: "Warehouse IoT sensors paired with permissioned Blockchain smart contracts track emergency kits from port staging to verified beneficiary families.",
    logistics: "Directly solves Latin American post-disaster diversion and convergence bottlenecks identified in literature.",
    source: "Arias-Aranda et al. (2021)"
  },
  {
    id: "ind-3",
    cat: "industry50",
    metric: "Wave 1–2 · AI",
    title: "Flood Digital Twin & Collaborative UAVs",
    body: "An AI flood Digital Twin dynamically reroutes ambulances around inundated streets while human-guided UAVs perform rapid 90-minute EDAN aerial mapping.",
    logistics: "Resolves coordination and information gaps highlighted in Latin American post-event reviews.",
    source: "Macias Moreira (2023) · WEF (2024)"
  }
];

const CUSTOM_KEY = "bq_mural_custom_v2";
const VOTE_KEY = "bq_mural_votes_v2";

let activeCat = "all";
let activeView = "board";
let activeHazard = null;
let searchQuery = "";

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore storage errors
  }
}

function getAllCards() {
  return [...BASE_CARDS, ...readJson(CUSTOM_KEY, [])];
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cardMatches(card) {
  const catOk = activeCat === "all" || card.cat === activeCat;
  const hay = `${card.title} ${card.body} ${card.logistics || ""} ${card.source} ${card.metric}`.toLowerCase();
  const qOk = !searchQuery || hay.includes(searchQuery);
  return catOk && qOk;
}

function cardMatchesHazard(card) {
  if (!activeHazard) return true;
  const h = HAZARDS.find((item) => item.id === activeHazard);
  if (!h) return true;
  const hay = `${card.title} ${card.body} ${card.logistics || ""}`.toLowerCase();
  return h.keywords.some((kw) => hay.includes(kw));
}

function updateCounts(cards) {
  const allEl = document.getElementById("cnt-all");
  if (allEl) allEl.textContent = cards.length;
  PILLARS.forEach((p) => {
    const el = document.getElementById(`cnt-${p.id}`);
    if (el) el.textContent = cards.filter((c) => c.cat === p.id).length;
  });
}

function renderHazards() {
  const container = document.getElementById("hazardChart");
  const resetBtn = document.getElementById("resetHazardBtn");
  resetBtn.hidden = !activeHazard;

  container.innerHTML = HAZARDS.map((h) => {
    const isAct = activeHazard === h.id;
    return `
      <div class="hazard-row ${isAct ? "active" : ""}" data-hazard="${h.id}" title="Click to highlight related mural cards">
        <span class="hazard-label">${h.label}</span>
        <div class="hazard-track">
          <div class="hazard-fill" style="width:${h.score * 10}%; background:${h.color};"></div>
        </div>
        <span class="hazard-val">${h.score.toFixed(1)}</span>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".hazard-row").forEach((row) => {
    row.addEventListener("click", () => {
      const hid = row.dataset.hazard;
      activeHazard = activeHazard === hid ? null : hid;
      renderHazards();
      renderCanvas();
    });
  });
}

function cardHtml(card, votes) {
  const p = PILLARS.find((x) => x.id === card.cat);
  const tagClass = card.cat === "vulnerabilities" || card.cat === "cases"
    ? "tag-risk"
    : card.cat === "industry50" || card.cat === "capacities"
    ? "tag-tech"
    : "";
  const count = votes[card.id] || 0;
  const dimmed = activeHazard && !cardMatchesHazard(card) ? "dimmed" : "";
  const delBtn = card.custom
    ? `<button type="button" class="delete-btn" data-del="${card.id}" title="Remove pin">Remove</button>`
    : "";

  return `
    <article class="pin-card ${dimmed}" data-card-id="${card.id}">
      <div class="pin-meta">
        <span class="pin-tag ${tagClass}">${p ? `${p.num} · ${p.short}` : card.cat}</span>
        <span class="pin-metric">${escapeHtml(card.metric)}</span>
      </div>
      <h3>${escapeHtml(card.title)}</h3>
      <p>${escapeHtml(card.body)}</p>
      <div class="pin-foot">
        <span>${escapeHtml(card.source)}</span>
        <div class="pin-actions">
          ${delBtn}
          <button type="button" class="endorse-btn ${count > 0 ? "voted" : ""}" data-vote="${card.id}" title="Endorse observation">▲ ${count}</button>
        </div>
      </div>
    </article>
  `;
}

function renderCanvas() {
  const canvas = document.getElementById("muralCanvas");
  const cards = getAllCards();
  const votes = readJson(VOTE_KEY, {});
  updateCounts(cards);

  const visibleCards = cards.filter(cardMatches);

  if (visibleCards.length === 0) {
    canvas.className = "board-canvas single-pillar";
    canvas.innerHTML = `<div class="empty-state">No mural pins match your current filter. Clear your search or switch pillars.</div>`;
    return;
  }

  if (activeView === "focus") {
    canvas.className = "board-canvas focus-grid";
    canvas.innerHTML = visibleCards.map((c) => cardHtml(c, votes)).join("");
  } else {
    const visiblePillars = activeCat === "all" ? PILLARS : PILLARS.filter((p) => p.id === activeCat);
    canvas.className = visiblePillars.length === 1 ? "board-canvas single-pillar" : "board-canvas";
    canvas.innerHTML = visiblePillars
      .map((p) => {
        const colCards = visibleCards.filter((c) => c.cat === p.id);
        if (colCards.length === 0 && searchQuery) return "";
        return `
          <section class="pillar-column">
            <div class="col-header">
              <div class="col-title-group">
                <span class="col-num">${p.num}</span>
                <h2 class="col-title">${p.label}</h2>
              </div>
              <span class="col-count">${colCards.length}</span>
            </div>
            ${colCards.map((c) => cardHtml(c, votes)).join("")}
          </section>
        `;
      })
      .join("");
  }

  bindCardEvents();
}

function bindCardEvents() {
  document.querySelectorAll(".endorse-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.vote;
      const votes = readJson(VOTE_KEY, {});
      votes[id] = votes[id] ? 0 : 1;
      writeJson(VOTE_KEY, votes);
      renderCanvas();
    });
  });

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.del;
      const custom = readJson(CUSTOM_KEY, []).filter((c) => c.id !== id);
      writeJson(CUSTOM_KEY, custom);
      renderCanvas();
    });
  });

  document.querySelectorAll(".pin-card").forEach((el) => {
    el.addEventListener("click", () => {
      const card = getAllCards().find((c) => c.id === el.dataset.cardId);
      if (card) openDetail(card);
    });
  });
}

function openDetail(card) {
  const p = PILLARS.find((x) => x.id === card.cat);
  document.getElementById("detailPillar").textContent = p ? `${p.num} · ${p.label}` : card.cat;
  document.getElementById("detailTitle").textContent = card.title;
  document.getElementById("detailBody").textContent = card.body;
  document.getElementById("detailLogistics").textContent =
    card.logistics || "Supports territorial risk awareness and multi-actor humanitarian coordination under Barranquilla's PMGRD.";
  document.getElementById("detailMetric").textContent = `Indicator: ${card.metric}`;
  document.getElementById("detailSource").textContent = `Source: ${card.source}`;
  document.getElementById("detailModal").hidden = false;
}

document.getElementById("closeDetailBtn").addEventListener("click", () => {
  document.getElementById("detailModal").hidden = true;
});

document.getElementById("detailModal").addEventListener("click", (e) => {
  if (e.target.id === "detailModal") e.target.hidden = true;
});

document.getElementById("openAddModalBtn").addEventListener("click", () => {
  document.getElementById("addModal").hidden = false;
});

["closeAddBtn", "cancelAddBtn"].forEach((id) => {
  document.getElementById(id).addEventListener("click", () => {
    document.getElementById("addModal").hidden = true;
  });
});

document.getElementById("addModal").addEventListener("click", (e) => {
  if (e.target.id === "addModal") e.target.hidden = true;
});

document.getElementById("noteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const cat = document.getElementById("noteCat").value;
  const title = document.getElementById("noteTitle").value.trim();
  const body = document.getElementById("noteBody").value.trim();
  const source = document.getElementById("noteSource").value.trim() || "Interactive Board Note";
  if (!title || !body) return;

  const custom = readJson(CUSTOM_KEY, []);
  custom.push({
    id: `custom-${Date.now()}`,
    custom: true,
    cat,
    metric: "Peer Pin",
    title,
    body,
    logistics: "Contributed interactively via the Phase 3 Web 2.0 Digital Mural.",
    source
  });
  writeJson(CUSTOM_KEY, custom);
  e.target.reset();
  document.getElementById("addModal").hidden = true;
  renderCanvas();
});

document.querySelectorAll(".pillar-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pillar-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    renderCanvas();
  });
});

document.querySelectorAll(".view-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".view-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeView = btn.dataset.view;
    renderCanvas();
  });
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderCanvas();
});

document.getElementById("resetHazardBtn").addEventListener("click", () => {
  activeHazard = null;
  renderHazards();
  renderCanvas();
});

renderHazards();
renderCanvas();
