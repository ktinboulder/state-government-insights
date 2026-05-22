const executiveProfiles = [
  {
    code: "CA",
    name: "California",
    region: "West",
    employeeSize: 224000,
    executiveAgencies: 23,
    capacityIndex: 92,
    confidence: 82,
    termLimits: "Yes",
    cabinetModel: "Agency secretaries coordinate large policy portfolios.",
    agencies: ["Health and Human Services", "Transportation", "Natural Resources", "Government Operations"],
    note: "Large workforce, broad cabinet portfolios, and year-round legislative infrastructure."
  },
  {
    code: "TX",
    name: "Texas",
    region: "South",
    employeeSize: 147000,
    executiveAgencies: 18,
    capacityIndex: 78,
    confidence: 76,
    termLimits: "No",
    cabinetModel: "Plural executive with several independently elected statewide offices.",
    agencies: ["Health and Human Services", "Transportation", "Public Safety", "Comptroller"],
    note: "Large operational scale, but authority is distributed across a plural executive structure."
  },
  {
    code: "NY",
    name: "New York",
    region: "Northeast",
    employeeSize: 180000,
    executiveAgencies: 21,
    capacityIndex: 86,
    confidence: 79,
    termLimits: "No",
    cabinetModel: "Executive departments and public authorities both shape capacity.",
    agencies: ["Health", "Transportation", "Environmental Conservation", "Budget"],
    note: "High legislative professionalization and a complex administrative state."
  },
  {
    code: "FL",
    name: "Florida",
    region: "South",
    employeeSize: 93000,
    executiveAgencies: 16,
    capacityIndex: 71,
    confidence: 73,
    termLimits: "Yes",
    cabinetModel: "Governor-centered administration with elected cabinet officers.",
    agencies: ["Health", "Transportation", "Education", "Emergency Management"],
    note: "Fast population growth increases demand on a comparatively lean state workforce."
  },
  {
    code: "CO",
    name: "Colorado",
    region: "West",
    employeeSize: 33000,
    executiveAgencies: 17,
    capacityIndex: 62,
    confidence: 77,
    termLimits: "Yes",
    cabinetModel: "Governor appoints executive directors across principal departments.",
    agencies: ["Health Care Policy", "Transportation", "Natural Resources", "Local Affairs"],
    note: "Medium-sized workforce with strong policy demands around growth, water, and housing."
  },
  {
    code: "MI",
    name: "Michigan",
    region: "Midwest",
    employeeSize: 48000,
    executiveAgencies: 18,
    capacityIndex: 65,
    confidence: 74,
    termLimits: "Yes",
    cabinetModel: "Principal departments combine direct service, regulatory, and economic portfolios.",
    agencies: ["Health and Human Services", "Transportation", "Treasury", "Labor and Economic Opportunity"],
    note: "A professional legislature interacts with a mid-scale executive branch."
  },
  {
    code: "NC",
    name: "North Carolina",
    region: "South",
    employeeSize: 82000,
    executiveAgencies: 15,
    capacityIndex: 68,
    confidence: 72,
    termLimits: "No",
    cabinetModel: "Council of State offices share authority with cabinet departments.",
    agencies: ["Health and Human Services", "Transportation", "Commerce", "Public Instruction"],
    note: "Distributed executive authority creates a useful comparison case for governance capacity."
  },
  {
    code: "MA",
    name: "Massachusetts",
    region: "Northeast",
    employeeSize: 45000,
    executiveAgencies: 12,
    capacityIndex: 66,
    confidence: 75,
    termLimits: "No",
    cabinetModel: "Secretariats group agencies into policy and service portfolios.",
    agencies: ["Health and Human Services", "Transportation", "Education", "Administration and Finance"],
    note: "Dense legislative representation and secretariat governance make it useful for structure analysis."
  },
  {
    code: "AZ",
    name: "Arizona",
    region: "West",
    employeeSize: 36000,
    executiveAgencies: 16,
    capacityIndex: 58,
    confidence: 70,
    termLimits: "Yes",
    cabinetModel: "Agency directors report through governor-led executive administration.",
    agencies: ["Health Services", "Transportation", "Economic Security", "Water Resources"],
    note: "Growth, border policy, and water management make capacity questions especially visible."
  },
  {
    code: "VT",
    name: "Vermont",
    region: "Northeast",
    employeeSize: 8000,
    executiveAgencies: 8,
    capacityIndex: 41,
    confidence: 71,
    termLimits: "No",
    cabinetModel: "Small executive agencies manage broad portfolios with limited scale.",
    agencies: ["Human Services", "Transportation", "Natural Resources", "Commerce and Community Development"],
    note: "A small executive workforce and large citizen legislature make Vermont a useful contrast case."
  }
];

const stateCodeByName = {
  Alabama: "AL", Alaska: "AK", Arizona: "AZ", Arkansas: "AR", California: "CA",
  Colorado: "CO", Connecticut: "CT", Delaware: "DE", Florida: "FL", Georgia: "GA",
  Hawaii: "HI", Idaho: "ID", Illinois: "IL", Indiana: "IN", Iowa: "IA",
  Kansas: "KS", Kentucky: "KY", Louisiana: "LA", Maine: "ME", Maryland: "MD",
  Massachusetts: "MA", Michigan: "MI", Minnesota: "MN", Mississippi: "MS", Missouri: "MO",
  Montana: "MT", Nebraska: "NE", Nevada: "NV", "New Hampshire": "NH", "New Jersey": "NJ",
  "New Mexico": "NM", "New York": "NY", "North Carolina": "NC", "North Dakota": "ND",
  Ohio: "OH", Oklahoma: "OK", Oregon: "OR", Pennsylvania: "PA", "Rhode Island": "RI",
  "South Carolina": "SC", "South Dakota": "SD", Tennessee: "TN", Texas: "TX", Utah: "UT",
  Vermont: "VT", Virginia: "VA", Washington: "WA", "West Virginia": "WV", Wisconsin: "WI",
  Wyoming: "WY"
};

const regionByState = {
  AL: "South", AK: "West", AZ: "West", AR: "South", CA: "West", CO: "West", CT: "Northeast",
  DE: "South", FL: "South", GA: "South", HI: "West", ID: "West", IL: "Midwest", IN: "Midwest",
  IA: "Midwest", KS: "Midwest", KY: "South", LA: "South", ME: "Northeast", MD: "South",
  MA: "Northeast", MI: "Midwest", MN: "Midwest", MS: "South", MO: "Midwest", MT: "West",
  NE: "Midwest", NV: "West", NH: "Northeast", NJ: "Northeast", NM: "West", NY: "Northeast",
  NC: "South", ND: "Midwest", OH: "Midwest", OK: "South", OR: "West", PA: "Northeast",
  RI: "Northeast", SC: "South", SD: "Midwest", TN: "South", TX: "South", UT: "West",
  VT: "Northeast", VA: "South", WA: "West", WV: "South", WI: "Midwest", WY: "West"
};

const appState = {
  records: [],
  legislatureUrls: new Map(),
  query: "",
  region: "all",
  bicameralOnly: false,
  fullTimeOnly: false,
  sortBy: "capacity",
  selectedCode: "CO"
};

const formatNumber = new Intl.NumberFormat("en-US");
const executiveByName = new Map(executiveProfiles.map((profile) => [profile.name, profile]));

const elements = {
  stateCount: document.querySelector("#stateCount"),
  agencyTotal: document.querySelector("#agencyTotal"),
  seatTotal: document.querySelector("#seatTotal"),
  confidenceAverage: document.querySelector("#confidenceAverage"),
  stateSearch: document.querySelector("#stateSearch"),
  regionFilter: document.querySelector("#regionFilter"),
  bicameralFilter: document.querySelector("#bicameralFilter"),
  fullTimeFilter: document.querySelector("#fullTimeFilter"),
  sortBy: document.querySelector("#sortBy"),
  resetFilters: document.querySelector("#resetFilters"),
  resultCount: document.querySelector("#resultCount"),
  stateGrid: document.querySelector("#stateGrid"),
  compareChart: document.querySelector("#compareChart"),
  stateDetails: document.querySelector("#stateDetails"),
  detailsTitle: document.querySelector("#details-title")
};

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (char === '"' && inQuotes && next === '"') {
      value += '"';
      index += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(value);
      if (row.some((cell) => cell.trim())) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  if (value || row.length) {
    row.push(value);
    rows.push(row);
  }

  const [headers, ...records] = rows;
  return records.map((record) => Object.fromEntries(headers.map((header, index) => [header, record[index] || ""])));
}

function seats(record) {
  return record.legislature.houseSeats + record.legislature.senateSeats;
}

function employeeBand(record) {
  if (!record.employeeSize) return "Pending";
  if (record.employeeSize >= 150000) return "Very large";
  if (record.employeeSize >= 75000) return "Large";
  if (record.employeeSize >= 30000) return "Medium";
  return "Small";
}

function confidenceClass(record) {
  if (!record.confidence) return "gold";
  if (record.confidence >= 78) return "green";
  if (record.confidence >= 73) return "gold";
  return "red";
}

function confidenceLabel(record) {
  return record.confidence ? `${record.confidence}% confidence` : "Legislature source";
}

function parseSeatCount(value) {
  const text = String(value || "").trim();
  if (text.toLowerCase().includes("no lower chamber")) return 0;
  const match = text.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function parseNumber(value) {
  const text = String(value || "").replace(/,/g, "");
  const match = text.match(/\d+/);
  return match ? Number(match[0]) : null;
}

function normalizeUrlRows(rows) {
  return new Map(rows.map((row) => [row.State, row["Official Legislature URL"]]));
}

function normalizeLegislature(row) {
  const name = row.State || row.entity;
  const code = stateCodeByName[name] || name.slice(0, 2).toUpperCase();
  const executive = executiveByName.get(name);
  const houseSeats = parseSeatCount(row["House/Lower Chamber Members"]);
  const senateSeats = parseSeatCount(row["Senate/Upper Chamber Members"]);

  return {
    code,
    name,
    region: executive?.region || regionByState[code] || "Unassigned",
    employeeSize: executive?.employeeSize || null,
    executiveAgencies: executive?.executiveAgencies || null,
    capacityIndex: executive?.capacityIndex || Math.min(95, Math.round((houseSeats + senateSeats) / 3)),
    confidence: executive?.confidence || null,
    cabinetModel: executive?.cabinetModel || "Executive branch profile not started yet.",
    agencies: executive?.agencies || [],
    note: executive?.note || "Legislature data is available; executive workforce and agency data is queued for a future data pass.",
    hasExecutiveProfile: Boolean(executive),
    sources: row["Legislature Sources"] || row.Sources,
    statisticsSources: row["Statistics Sources"] || "",
    officialUrl: appState.legislatureUrls.get(name) || "",
    statistics: {
      population: parseNumber(row["Total Population"]),
      populationYear: row["Population Year"] || "",
      medicare: parseNumber(row["Total Medicare Enrollees"]),
      medicareYear: row["Medicare Year"] || "",
      medicaidChip: parseNumber(row["Total Medicaid + CHIP Enrollees"]),
      medicaidYear: row["Medicaid Year"] || "",
      snap: parseNumber(row["Total SNAP Participants"]),
      snapYear: row["SNAP Year"] || "",
      wic: parseNumber(row["Total WIC Participants"]),
      wicYear: row["WIC Year"] || "",
      largeCities: parseNumber(row["Cities Over 1 Million"]) || 0,
      largeCityNames: row["Cities Over 1 Million (names)"] || "None"
    },
    chamberSummary: houseSeats > 0
      ? [`${row["House Majority Party (2025-2026)"]} House`, `${row["Senate Majority Party (2025-2026)"]} Senate`]
      : [`${row["Senate Majority Party (2025-2026)"]} unicameral chamber`],
    legislature: {
      name: row["Legislature Name"],
      construction: houseSeats > 0 && senateSeats > 0 ? "Bicameral" : "Unicameral",
      houseSeats,
      senateSeats,
      houseMajority: houseSeats > 0 ? row["House Majority Party (2025-2026)"] : "No lower chamber",
      senateMajority: row["Senate Majority Party (2025-2026)"],
      professionalization: row["Session Type (Full-time/Part-time/Hybrid)"],
      sessionStart: row["Session Start (typical)"],
      sessionEnd: row["Session End (typical)"],
      termLimits: executive?.termLimits || "Not tracked"
    }
  };
}

async function loadRecords() {
  const [legislatureResponse, urlResponse] = await Promise.all([
    fetch("data/state_legislatures_full.csv"),
    fetch("data/state_legislature_urls.csv")
  ]);
  if (!legislatureResponse.ok) throw new Error(`Could not load legislature CSV: ${legislatureResponse.status}`);
  if (!urlResponse.ok) throw new Error(`Could not load legislature URL CSV: ${urlResponse.status}`);

  appState.legislatureUrls = normalizeUrlRows(parseCsv(await urlResponse.text()));
  const rows = parseCsv(await legislatureResponse.text());
  appState.records = rows.map(normalizeLegislature).sort((a, b) => a.name.localeCompare(b.name));
}

function getFilteredStates() {
  const query = appState.query.trim().toLowerCase();
  const filtered = appState.records.filter((record) => {
    const searchable = [
      record.name,
      record.code,
      record.region,
      record.cabinetModel,
      record.note,
      record.legislature.name,
      record.legislature.professionalization,
      record.legislature.houseMajority,
      record.legislature.senateMajority,
      record.legislature.sessionStart,
      record.legislature.sessionEnd,
      record.officialUrl,
      record.statistics.largeCityNames,
      ...record.agencies
    ].join(" ").toLowerCase();

    const matchesQuery = !query || searchable.includes(query);
    const matchesRegion = appState.region === "all" || record.region === appState.region;
    const matchesBicameral = !appState.bicameralOnly || record.legislature.construction === "Bicameral";
    const matchesFullTime = !appState.fullTimeOnly || record.legislature.professionalization === "Full-time";
    return matchesQuery && matchesRegion && matchesBicameral && matchesFullTime;
  });

  const sorters = {
    capacity: (a, b) => b.capacityIndex - a.capacityIndex,
    employees: (a, b) => (b.employeeSize || 0) - (a.employeeSize || 0),
    agencies: (a, b) => (b.executiveAgencies || 0) - (a.executiveAgencies || 0),
    legislators: (a, b) => seats(b) - seats(a),
    confidence: (a, b) => (b.confidence || 0) - (a.confidence || 0),
    state: (a, b) => a.name.localeCompare(b.name)
  };

  return filtered.sort(sorters[appState.sortBy]);
}

function renderMetrics() {
  const agencyProfiles = appState.records.filter((record) => record.hasExecutiveProfile).length;
  const seatTotal = appState.records.reduce((sum, record) => sum + seats(record), 0);
  const confidenceRecords = appState.records.filter((record) => record.confidence);
  const confidenceAverage = Math.round(
    confidenceRecords.reduce((sum, record) => sum + record.confidence, 0) / confidenceRecords.length
  );

  elements.stateCount.textContent = appState.records.length;
  elements.agencyTotal.textContent = formatNumber.format(agencyProfiles);
  elements.seatTotal.textContent = formatNumber.format(seatTotal);
  elements.confidenceAverage.textContent = `${confidenceAverage}%`;
}

function serviceShare(record, key) {
  const value = record.statistics[key];
  if (!value || !record.statistics.population) return "Pending";
  return `${Math.round((value / record.statistics.population) * 100)}%`;
}

function renderRegionOptions() {
  const regions = [...new Set(appState.records.map((record) => record.region))].sort();
  elements.regionFilter.innerHTML = `<option value="all">All regions</option>`;
  regions.forEach((region) => {
    const option = document.createElement("option");
    option.value = region;
    option.textContent = region;
    elements.regionFilter.append(option);
  });
}

function renderCards(records) {
  elements.resultCount.textContent = `${records.length} ${records.length === 1 ? "state" : "states"}`;

  if (!records.length) {
    elements.stateGrid.innerHTML = `<p>No states match the current filters.</p>`;
    return;
  }

  elements.stateGrid.innerHTML = records.map((record) => `
    <article class="state-card ${record.code === appState.selectedCode ? "selected" : ""}">
      <div class="card-top">
        <div>
          <h3>${record.name}</h3>
          <p>${record.region} · ${record.legislature.professionalization} legislature</p>
        </div>
        <span class="tag ${confidenceClass(record)}">${confidenceLabel(record)}</span>
      </div>

      <div class="signal-grid">
        <div class="signal">
          <strong>${record.employeeSize ? formatNumber.format(record.employeeSize) : "Pending"}</strong>
          <span>${employeeBand(record)} employee size</span>
        </div>
        <div class="signal">
          <strong>${record.executiveAgencies || "Pending"}</strong>
          <span>executive agencies</span>
        </div>
        <div class="signal">
          <strong>${seats(record)}</strong>
          <span>legislative seats</span>
        </div>
      </div>

      <div class="bar" aria-label="Capacity index ${record.capacityIndex} out of 100">
        <span style="width: ${record.capacityIndex}%"></span>
      </div>

      <ul class="agency-list">
        ${record.agencies.length
          ? record.agencies.slice(0, 4).map((agency) => `<li>${agency}</li>`).join("")
          : record.chamberSummary.map((item) => `<li>${item}</li>`).join("")}
      </ul>

      <button type="button" data-code="${record.code}" title="Inspect ${record.name}">Inspect</button>
    </article>
  `).join("");
}

function renderCompare(records) {
  const topRecords = records.slice(0, 6);
  elements.compareChart.innerHTML = topRecords.map((record) => `
    <div class="compare-row">
      <strong>${record.name}</strong>
      <div class="bar" aria-label="${record.name} capacity index">
        <span style="width: ${record.capacityIndex}%"></span>
      </div>
      <span>${record.capacityIndex}/100</span>
    </div>
  `).join("");
}

function renderDetails() {
  const record = appState.records.find((item) => item.code === appState.selectedCode) || appState.records[0];
  if (!record) return;

  elements.detailsTitle.textContent = `${record.name} profile`;
  elements.stateDetails.innerHTML = `
    <article class="detail-block">
      <h3>Executive branch readout</h3>
      <p>${record.note}</p>
      <ul class="detail-list">
        <li><span>Employee size estimate</span><strong>${record.employeeSize ? formatNumber.format(record.employeeSize) : "Pending"}</strong></li>
        <li><span>Executive agencies tracked</span><strong>${record.executiveAgencies || "Pending"}</strong></li>
        <li><span>Cabinet model</span><strong>${record.cabinetModel}</strong></li>
        <li><span>Capacity index</span><strong>${record.capacityIndex}/100</strong></li>
      </ul>
    </article>
    <article class="detail-block">
      <h3>Legislature construction</h3>
      ${record.officialUrl
        ? `<a class="source-link" href="${record.officialUrl}" target="_blank" rel="noreferrer">Official legislature site</a>`
        : ""}
      <ul class="detail-list">
        <li><span>Legislature</span><strong>${record.legislature.name}</strong></li>
        <li><span>Construction</span><strong>${record.legislature.construction}</strong></li>
        <li><span>House seats</span><strong>${record.legislature.houseSeats}</strong></li>
        <li><span>House majority</span><strong>${record.legislature.houseMajority}</strong></li>
        <li><span>Senate seats</span><strong>${record.legislature.senateSeats}</strong></li>
        <li><span>Senate majority</span><strong>${record.legislature.senateMajority}</strong></li>
        <li><span>Session type</span><strong>${record.legislature.professionalization}</strong></li>
        <li><span>Typical start</span><strong>${record.legislature.sessionStart}</strong></li>
        <li><span>Typical end</span><strong>${record.legislature.sessionEnd}</strong></li>
      </ul>
    </article>
    <article class="detail-block">
      <h3>Public service context</h3>
      <ul class="detail-list">
        <li><span>Population</span><strong>${record.statistics.population ? `${formatNumber.format(record.statistics.population)} (${record.statistics.populationYear})` : "Pending"}</strong></li>
        <li><span>Medicare enrollees</span><strong>${record.statistics.medicare ? `${formatNumber.format(record.statistics.medicare)} (${serviceShare(record, "medicare")})` : "Pending"}</strong></li>
        <li><span>Medicaid + CHIP enrollees</span><strong>${record.statistics.medicaidChip ? `${formatNumber.format(record.statistics.medicaidChip)} (${serviceShare(record, "medicaidChip")})` : "Pending"}</strong></li>
        <li><span>SNAP participants</span><strong>${record.statistics.snap ? `${formatNumber.format(record.statistics.snap)} (${serviceShare(record, "snap")})` : "Pending"}</strong></li>
        <li><span>WIC participants</span><strong>${record.statistics.wic ? `${formatNumber.format(record.statistics.wic)} (${serviceShare(record, "wic")})` : "Pending"}</strong></li>
        <li><span>Cities over 1 million</span><strong>${record.statistics.largeCities}: ${record.statistics.largeCityNames}</strong></li>
      </ul>
    </article>
  `;
}

function render() {
  const filtered = getFilteredStates();
  if (!filtered.some((record) => record.code === appState.selectedCode) && filtered.length) {
    appState.selectedCode = filtered[0].code;
  }
  renderCards(filtered);
  renderCompare(filtered);
  renderDetails();
}

function bindEvents() {
  elements.stateSearch.addEventListener("input", (event) => {
    appState.query = event.target.value;
    render();
  });

  elements.regionFilter.addEventListener("change", (event) => {
    appState.region = event.target.value;
    render();
  });

  elements.bicameralFilter.addEventListener("change", (event) => {
    appState.bicameralOnly = event.target.checked;
    render();
  });

  elements.fullTimeFilter.addEventListener("change", (event) => {
    appState.fullTimeOnly = event.target.checked;
    render();
  });

  elements.sortBy.addEventListener("change", (event) => {
    appState.sortBy = event.target.value;
    render();
  });

  elements.resetFilters.addEventListener("click", () => {
    appState.query = "";
    appState.region = "all";
    appState.bicameralOnly = false;
    appState.fullTimeOnly = false;
    appState.sortBy = "capacity";
    elements.stateSearch.value = "";
    elements.regionFilter.value = "all";
    elements.bicameralFilter.checked = false;
    elements.fullTimeFilter.checked = false;
    elements.sortBy.value = "capacity";
    render();
  });

  elements.stateGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-code]");
    if (!button) return;
    appState.selectedCode = button.dataset.code;
    render();
    document.querySelector(".details").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

async function init() {
  try {
    await loadRecords();
    renderMetrics();
    renderRegionOptions();
    bindEvents();
    render();
  } catch (error) {
    elements.stateGrid.innerHTML = `<p>Could not load the data CSV files. Start a local server or check the <code>data/</code> folder paths.</p>`;
    console.error(error);
  }
}

init();
