const PILLARS = [
  { id: "figures", num: "01", label: "Figures & Data", short: "Figures" },
  { id: "cases", num: "02", label: "Recent Cases", short: "Cases" },
  { id: "vulnerabilities", num: "03", label: "Vulnerabilities", short: "Vulnerabilities" },
  { id: "actors", num: "04", label: "Key Actors", short: "Actors" },
  { id: "capacities", num: "05", label: "Municipal Capacities (Law 1523)", short: "Capacities" },
  { id: "industry50", num: "06", label: "Industry 5.0", short: "Industry 5.0" }
];

const HAZARDS = [
  { id: "arroyos", label: "Urban Arroyos", score: 9.2, color: "#b45309", keywords: ["arroyo", "flash", "runoff", "drainage", "storm"] },
  { id: "river", label: "Magdalena Surge", score: 7.6, color: "#0f3d6e", keywords: ["magdalena", "river", "flores", "surge", "nina"] },
  { id: "wind", label: "Tropical Squalls", score: 7.1, color: "#475569", keywords: ["wind", "vendaval", "squall", "roof", "power"] },
  { id: "coastal", label: "Coastal & Estuary", score: 6.2, color: "#1e6f5c", keywords: ["caribbean", "coastal", "mallorquin", "dimar"] },
  { id: "hazmat", label: "Port & Logistics", score: 5.4, color: "#78716c", keywords: ["port", "airport", "cargo", "hub", "blockchain"] }
];

const MAP_NODES = [
  {
    id: "node-c84",
    x: 248,
    y: 138,
    color: "#1e6f5c",
    type: "Canalized Corridor",
    locality: "Riomar / Norte-Centro",
    title: "Calle 84, Calle 76 & Rebolo Canalization",
    desc: "Underground storm-drainage tunnels transformed historically lethal street torrents into controlled hydraulic conduits, restoring year-round vehicle and ambulance access.",
    tech: "Baseline structural benchmark extended by AI Digital Twin routing across adjacent uncanalized connectors.",
    filterKeyword: "canalization"
  },
  {
    id: "node-c21",
    x: 342,
    y: 196,
    color: "#b45309",
    type: "Flash-Flood Risk",
    locality: "Sur Oriente / Centro",
    title: "Arroyo Carrera 21 & Arroyo León Basin",
    desc: "High-slope urban channels carry extreme surface runoff during April–November rains, disrupting arterial distribution and trapping vehicles when peripheral drains overflow.",
    tech: "Ultrasonic IoT water-level sensors + automated geo-targeted WhatsApp/SMS sirens managed with local JAC brigades.",
    filterKeyword: "arroyo"
  },
  {
    id: "node-sw",
    x: 162,
    y: 222,
    color: "#b45309",
    type: "High Vulnerability",
    locality: "Sur Occidente",
    title: "Laderas del Sur Occidente & Culverts",
    desc: "Steep terrain combined with high urban imperviousness and solid-waste culvert blockages exposes dense neighborhoods to sudden flash backflows and isolation.",
    tech: "Smart waste-trap telemetry in culverts + collaborative EDAN drone mapping within 90 minutes of storm peaks.",
    filterKeyword: "culverts"
  },
  {
    id: "node-lf",
    x: 218,
    y: 78,
    color: "#b45309",
    type: "Riverine & Estuary",
    locality: "Las Flores / Mallorquín",
    title: "Magdalena Backwater & Ciénaga de Mallorquín",
    desc: "During ENSO (La Niña) cycles, rising Magdalena River discharge and coastal swells flood riverside fishing settlements and low-lying port access links.",
    tech: "IDEAM/DIMAR telemetry feeds integrated with shallow-draft fluvial contingency staging.",
    filterKeyword: "magdalena"
  },
  {
    id: "node-so",
    x: 398,
    y: 238,
    color: "#b45309",
    type: "Windstorm Exposure",
    locality: "Metropolitana / Sur Oriente",
    title: "Tropical Squalls & Vendavales Corridor",
    desc: "Convective wind gusts damage roofs, power distribution lines, and neighborhood health centers, threatening vaccine cold-chain integrity.",
    tech: "Decentralized solar + battery microgrids for priority community shelters and pre-positioned relief kits.",
    filterKeyword: "vendavales"
  },
  {
    id: "node-port",
    x: 492,
    y: 152,
    color: "#0f3d6e",
    type: "Logistics Hub",
    locality: "Port & Fluvial Terminal",
    title: "Sociedad Portuaria & Magdalena Fluvial Hub",
    desc: "Primary maritime and river gateway for Northern Colombia capable of receiving large-scale emergency cargo when Andean highways close.",
    tech: "IoT warehouse sensors + Blockchain smart contracts ensuring end-to-end humanitarian kit traceability.",
    filterKeyword: "blockchain"
  },
  {
    id: "node-air",
    x: 446,
    y: 278,
    color: "#0f3d6e",
    type: "Logistics Hub",
    locality: "Soledad / Metro South",
    title: "Ernesto Cortissoz International Airport Hub",
    desc: "Regional cargo apron supporting tactical air-bridge inflows, medical supplies, and rapid multi-agency deployment.",
    tech: "Synced with PMU Digital Twin dispatch to avoid flooded urban corridors during last-mile relief runs.",
    filterKeyword: "tri-modal"
  }
];

const BASE_CARDS = [
  {
    id: "fig-1",
    cat: "figures",
    metric: "1.29M · 166 km²",
    title: "Demographics, 5 Localities & Urban Density (DANE)",
    body: "Barranquilla concentrates ~1.29M inhabitants (DANE) across 166 km² divided into 5 localities (Riomar, Norte-Centro Histórico, Sur Occidente, Metropolitana, Sur Oriente), reaching ~7,950 inhabitants/km².",
    logistics: "High population density along steep urban basins requires decentralized pre-positioned relief depots per locality.",
    source: "DANE · Barranquilla PMGRD"
  },
  {
    id: "fig-2",
    cat: "figures",
    metric: "30+ Channels",
    title: "Urban Arroyo Flash-Flood Footprint",
    body: "More than 30 urban arroyos cut across residential and arterial corridors between April and November, generating 80–120 mm convective storm runoff peaks within 15–20 minutes.",
    logistics: "Sudden flash-flood severance breaks ambulance and last-mile delivery windows across 50+ intersections.",
    source: "OGRD Barranquilla"
  },
  {
    id: "fig-3",
    cat: "figures",
    metric: ">80% Hydromet",
    title: "National Climate-Risk Benchmark (CONPES 4058)",
    body: "Over 80% of recorded Colombian disasters are hydrometeorological, prompting DNP CONPES 4058 mandates for climate-variability adaptation and territorial risk financing.",
    logistics: "Unlocks national co-financing for predictive early-warning telemetry and storm-resilient urban supply corridors.",
    source: "DNP CONPES 4058 (2021)"
  },
  {
    id: "cas-1",
    cat: "cases",
    metric: "2015–2024",
    title: "Arroyos Calle 84, 76, Rebolo & Carrera 21",
    body: "Historically lethal street torrents swept vehicles and cut emergency access until staged underground hydraulic canalization neutralized core corridors, leaving uncanalized basins exposed.",
    logistics: "Demonstrates how civil works reduce fatalities while digital warning remains vital for peripheral sectors.",
    source: "Barranquilla PMGRD"
  },
  {
    id: "cas-2",
    cat: "cases",
    metric: "ENSO Peaks",
    title: "Magdalena River & Las Flores Flooding",
    body: "During La Niña cycles, Magdalena River discharge and Ciénaga de Mallorquín backwaters flood riverside fishing settlements and low-lying industrial access roads.",
    logistics: "Requires shallow-draft fluvial contingency routing and waterproofed emergency food/hygiene staging.",
    source: "IDEAM · CRA Bulletins"
  },
  {
    id: "cas-3",
    cat: "cases",
    metric: "2022–2025",
    title: "Caribbean Tropical Squalls & Vendavales",
    body: "Convective wind gusts damage roofs, power distribution lines, and health clinics across Sur Occidente and Sur Oriente wards, triggering urgent shelter-kit demand.",
    logistics: "Grid outages threaten vaccine cold-chain storage, underscoring the need for solar shelter microgrids.",
    source: "OGRD Emergency Logs"
  },
  {
    id: "vul-1",
    cat: "vulnerabilities",
    metric: "Physical",
    title: "Urban Imperviousness & Steep Slope Runoff",
    body: "Dense asphalt paving eliminates natural infiltration while steep gradients accelerate surface runoff velocity toward the Magdalena River within 15–25 minutes.",
    logistics: "Short concentration times leave almost zero margin for manual road-closure warnings without automated sensors.",
    source: "Barranquilla POT · PMGRD"
  },
  {
    id: "vul-2",
    cat: "vulnerabilities",
    metric: "Environmental",
    title: "Solid Waste Obstruction in Culverts",
    body: "Improper solid waste disposal in open channels blocks storm-drainage grates, triggering localized flash backflows even during moderate rainfall events.",
    logistics: "Preventive sanitation telemetry directly protects downstream last-mile transport corridors.",
    source: "CRA · ADI"
  },
  {
    id: "vul-3",
    cat: "vulnerabilities",
    metric: "Socio-Spatial",
    title: "Informal Settlements & Alert Gaps",
    body: "Low-income households on unstable slopes and floodplains suffer compounded asset losses and lack real-time household-level early warning alerts.",
    logistics: "Confirms WEF (2024) warnings on cascading extreme-weather impacts on critical urban infrastructure.",
    source: "WEF (2024) · PNGRD (2024)"
  },
  {
    id: "act-1",
    cat: "actors",
    metric: "District Level",
    title: "CDGRD, OGRD & Mayor's Authority (Law 1523)",
    body: "Under Law 1523 of 2012 (Art. 14), the District Mayor chairs the CDGRD, coordinated operationally by OGRD and articulated nationally with UNGRD under PNGRD 2024–2030.",
    logistics: "Establishes unified legal authority to activate emergency procurement and multi-agency mobilization.",
    source: "Law 1523/2012 · PNGRD 2024"
  },
  {
    id: "act-2",
    cat: "actors",
    metric: "Technical Level",
    title: "CRA, IDEAM & DIMAR Monitoring Network",
    body: "Regional environmental authority (CRA), IDEAM, and maritime authority (DIMAR) issue real-time rainfall, river-gauge, and coastal surge advisories.",
    logistics: "Supplies upstream hydro-meteorological feeds required to power predictive flood-routing models.",
    source: "SNGRD Technical Committee"
  },
  {
    id: "act-3",
    cat: "actors",
    metric: "Operational & JAC",
    title: "First Responders, Port Hub & JAC Brigades",
    body: "Firefighters, Civil Defense, Red Cross, PONALSAR, Port/Airport operators, and Juntas de Acción Comunal (JAC) execute search, rescue, and neighborhood relief.",
    logistics: "Pairing heavy port/air assets with trusted JAC community leaders removes last-mile distribution friction.",
    source: "Barranquilla ERE"
  },
  {
    id: "cap-1",
    cat: "capacities",
    metric: "Risk Knowledge",
    title: "PMGRD Zoning, POT Maps & Hydrological Telemetry",
    body: "Law 1523 Process 1: Barranquilla maintains an updated PMGRD, POT flood-risk zoning, and river/rain monitoring feeds from CRA, IDEAM, and DIMAR.",
    logistics: "Provides baseline hazard maps ready to ingest live IoT arroyo depth sensors.",
    source: "OGRD · Law 1523 Process 1"
  },
  {
    id: "cap-2",
    cat: "capacities",
    metric: "Risk Reduction",
    title: "FDGRD Financing & Staged Arroyo Canalization",
    body: "Law 1523 Process 2: District Risk Fund (FDGRD) and municipal bonds sustained multi-phase underground drainage tunnels across high-risk corridors.",
    logistics: "Demonstrates strong municipal fiscal and engineering capacity to co-finance Wave-1 smart resilience upgrades.",
    source: "District Plan · Law 1523 Process 2"
  },
  {
    id: "cap-3",
    cat: "capacities",
    metric: "Disaster Mgmt",
    title: "ERE, PMU, EDAN Teams & Tri-Modal Cargo Hub",
    body: "Law 1523 Process 3: Active ERE protocols, Unified Command Post (PMU), EDAN teams, plus Maritime Port, Fluvial terminals, and Ernesto Cortissoz Airport.",
    logistics: "Positions Barranquilla as Northern Colombia's premier redundant tri-modal humanitarian staging hub.",
    source: "ERE · Law 1523 Process 3"
  },
  {
    id: "ind-1",
    cat: "industry50",
    metric: "Wave 1 · IoT",
    title: "Ultrasonic Arroyo Sensors + JAC Community Alerts",
    body: "Low-cost ultrasonic depth gauges on uncanalized arroyos trigger automated geo-targeted WhatsApp/SMS sirens co-managed with neighborhood JAC leaders.",
    logistics: "Embodies Industry 5.0 by pairing real-time IoT telemetry with human community governance inside 3 minutes.",
    source: "Industry 5.0 Action Plan"
  },
  {
    id: "ind-2",
    cat: "industry50",
    metric: "Wave 1 · Ledger",
    title: "IoT + Blockchain Relief Kit Traceability",
    body: "Warehouse IoT sensors paired with permissioned Blockchain smart contracts track emergency kits from Port/Airport staging to verified beneficiary families.",
    logistics: "Eliminates aid diversion and material convergence bottlenecks across multi-actor operations.",
    source: "Arias-Aranda et al. (2021)"
  },
  {
    id: "ind-3",
    cat: "industry50",
    metric: "Wave 1–2 · AI",
    title: "Flood Digital Twin & Collaborative EDAN UAVs",
    body: "An AI flood Digital Twin dynamically reroutes ambulances around inundated corridors while human-guided UAVs execute 90-minute EDAN damage mapping.",
    logistics: "Resolves post-disaster coordination and information gaps documented in Latin American reviews.",
    source: "Macias Moreira (2023) · WEF (2024)"
  }
];

const CUSTOM_KEY = "bq_mural_custom_v3";
const VOTE_KEY = "bq_mural_votes_v3";

let activeCat = "all";
let activeView = "board";
let activeHazard = null;
let activeMapNode = MAP_NODES[1].id;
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

function renderMap() {
  const layer = document.getElementById("mapPinsLayer");
  if (!layer) return;

  layer.innerHTML = MAP_NODES.map((n) => {
    const isAct = n.id === activeMapNode;
    return `
      <g class="map-pin ${isAct ? "active" : ""}" data-node="${n.id}" transform="translate(${n.x}, ${n.y})">
        <circle class="pin-ring" r="${isAct ? 14 : 10}" fill="${n.color}" opacity="${isAct ? 0.22 : 0.12}" />
        <circle class="pin-dot" r="6" fill="${n.color}" stroke="#FFFFFF" stroke-width="1.5" />
        <text class="pin-lbl" x="10" y="3">${escapeHtml(n.locality.split("/")[0].trim())}</text>
      </g>
    `;
  }).join("");

  layer.querySelectorAll(".map-pin").forEach((el) => {
    el.addEventListener("click", () => {
      activeMapNode = el.dataset.node;
      renderMap();
      renderInspector();
    });
  });
}

function renderInspector() {
  const node = MAP_NODES.find((n) => n.id === activeMapNode) || MAP_NODES[0];
  document.getElementById("inspType").textContent = node.type;
  document.getElementById("inspLoc").textContent = node.locality;
  document.getElementById("inspTitle").textContent = node.title;
  document.getElementById("inspDesc").textContent = node.desc;
  document.getElementById("inspTech").textContent = node.tech;
  const btn = document.getElementById("inspFilterBtn");
  btn.hidden = false;
  btn.onclick = () => {
    searchQuery = node.filterKeyword;
    document.getElementById("searchInput").value = node.filterKeyword;
    activeCat = "all";
    document.querySelectorAll(".pillar-tab").forEach((b) => b.classList.toggle("active", b.dataset.cat === "all"));
    renderCanvas();
    document.getElementById("muralCanvas").scrollIntoView({ behavior: "smooth", block: "start" });
  };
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

renderMap();
renderInspector();
renderHazards();
renderCanvas();
