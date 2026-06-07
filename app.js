const prepItems = [
  {
    id: "passport-entry-check",
    name: "Passport and entry documents",
    category: "Documents",
    condition: "International entry",
    urgency: "Critical",
    status: "Needs action",
    packingLocation: "Front pocket of personal bag",
    summary: "Confirm passport validity, visa rules, and printed backup copies before airport arrival.",
    riskNote: "A passport with less than six months validity or missing entry paperwork can stop the trip at check-in.",
    nextAction: "Check expiration date, save a digital copy, and place one printed copy with the itinerary."
  },
  {
    id: "transit-card-cash",
    name: "Transit card and small cash",
    category: "Money",
    condition: "Urban arrival",
    urgency: "Soon",
    status: "Not started",
    packingLocation: "Wallet and phone case",
    summary: "Prepare local transit payment and enough cash for a late arrival or kiosk outage.",
    riskNote: "Payment apps and foreign cards can fail at train gates, taxis, and small food counters.",
    nextAction: "Add a transit card to the phone wallet and set aside the first-day cash envelope."
  },
  {
    id: "rain-layer",
    name: "Packable rain layer",
    category: "Clothing",
    condition: "Rainy season",
    urgency: "Soon",
    status: "Needs action",
    packingLocation: "Outer suitcase pocket",
    summary: "Keep a light shell accessible for humid rain without taking prime packing space.",
    riskNote: "Rain gear buried in luggage is not useful when the first transfer starts outside.",
    nextAction: "Test that the jacket fits over the day bag strap and move it to an exterior pocket."
  },
  {
    id: "adapter-power-bank",
    name: "Adapter and charged power bank",
    category: "Electronics",
    condition: "Long flight",
    urgency: "Critical",
    status: "Ready",
    packingLocation: "Tech pouch in personal item",
    summary: "Universal adapter, USB-C cable, and charged battery are staged together.",
    riskNote: "A drained phone during arrival can block navigation, translation, and hotel confirmation access.",
    nextAction: "Top off the battery the night before departure and return it to the tech pouch."
  },
  {
    id: "medication-buffer",
    name: "Medication buffer and prescriptions",
    category: "Health",
    condition: "International entry",
    urgency: "Critical",
    status: "Needs action",
    packingLocation: "Personal item, original packaging",
    summary: "Carry regular medication with a buffer supply and prescription documentation.",
    riskNote: "Checked bags can be delayed, and unlabeled medication may raise questions at customs.",
    nextAction: "Count doses for the trip plus three days and pack the prescription note with the medicine."
  },
  {
    id: "laundry-kit",
    name: "Compact laundry kit",
    category: "Packing",
    condition: "Eight-day stay",
    urgency: "Optional",
    status: "Not started",
    packingLocation: "Mesh pouch inside suitcase lid",
    summary: "Small detergent sheets and a sink stopper reduce clothing volume for a longer stay.",
    riskNote: "Without a refresh plan, the bag drifts toward overpacking and fewer useful outfit options.",
    nextAction: "Add three detergent sheets, a dry bag, and one spare packing cube."
  },
  {
    id: "offline-itinerary",
    name: "Offline itinerary packet",
    category: "Documents",
    condition: "Low connectivity",
    urgency: "Soon",
    status: "Ready",
    packingLocation: "Phone files app and paper folder",
    summary: "Hotel address, flight details, insurance, and emergency contacts are available offline.",
    riskNote: "Arrival pressure gets worse when mobile data setup fails and addresses are only in email.",
    nextAction: "Review the packet after any flight or hotel change."
  },
  {
    id: "walking-shoes",
    name: "Broken-in walking shoes",
    category: "Clothing",
    condition: "High walking days",
    urgency: "Soon",
    status: "Ready",
    packingLocation: "Worn on departure day",
    summary: "Primary walking shoes are tested for long station transfers and wet pavement.",
    riskNote: "New shoes can turn a high-mileage itinerary into a first-aid problem by day two.",
    nextAction: "Pack blister strips in the health pouch and wear the shoes on the flight."
  },
  {
    id: "japan-esim-setup",
    name: "Japan eSIM and roaming fallback",
    category: "Electronics",
    condition: "Low connectivity",
    urgency: "Critical",
    status: "Needs action",
    packingLocation: "Phone settings and printed QR backup",
    summary: "Install the Japan eSIM before departure and keep carrier roaming as a backup for arrival.",
    riskNote: "Airport Wi-Fi can be crowded, and a failed data setup makes maps, translation, and hotel contact harder.",
    nextAction: "Install the eSIM profile, screenshot the activation instructions, and confirm roaming PIN access."
  },
  {
    id: "yen-arrival-envelope",
    name: "Yen arrival envelope",
    category: "Money",
    condition: "Urban arrival",
    urgency: "Soon",
    status: "Ready",
    packingLocation: "Zipped wallet sleeve",
    summary: "Small-denomination yen is staged for airport train tickets, lockers, and first-night food.",
    riskNote: "Some station machines, coin lockers, and neighborhood shops still work more reliably with cash.",
    nextAction: "Keep the envelope separate from daily cards and move leftover coins into the transit pouch."
  },
  {
    id: "customs-address-card",
    name: "Customs address card",
    category: "Documents",
    condition: "International entry",
    urgency: "Critical",
    status: "Ready",
    packingLocation: "Passport folder and phone notes",
    summary: "Hotel name, postal code, address, and phone number are ready for arrival forms.",
    riskNote: "Entry forms and airline checks often require a precise first-night address, not just a booking app screen.",
    nextAction: "Confirm the first-night hotel address after any lodging change and keep it with the passport."
  },
  {
    id: "onsen-modest-swimwear",
    name: "Onsen and spa cover-up",
    category: "Clothing",
    condition: "Rainy season",
    urgency: "Optional",
    status: "Not started",
    packingLocation: "Small packing cube with sleepwear",
    summary: "Light cover-up and compact towel support hotel spa visits and humid laundry gaps.",
    riskNote: "A missing modest layer can make shared spa or hotel-laundry routines awkward during a rainy itinerary.",
    nextAction: "Check accommodation rules, then pack the cover-up only if the spa or bath plan stays on the itinerary."
  }
];

const initialState = {
  search: "",
  category: "all",
  urgency: "all",
  status: "all",
  condition: "all",
  selectedId: prepItems[0].id
};

const state = { ...initialState };

const elements = {
  search: document.querySelector("#search"),
  category: document.querySelector("#category-filter"),
  urgency: document.querySelector("#urgency-filter"),
  status: document.querySelector("#status-filter"),
  condition: document.querySelector("#condition-filter"),
  reset: document.querySelector("#reset-button"),
  emptyReset: document.querySelector("#empty-reset"),
  list: document.querySelector("#prep-list"),
  detail: document.querySelector("#item-detail"),
  empty: document.querySelector("#empty-state"),
  emptyCopy: document.querySelector("#empty-copy"),
  resultSummary: document.querySelector("#result-summary"),
  totalCount: document.querySelector("#total-count"),
  dueCount: document.querySelector("#due-count"),
  packedCount: document.querySelector("#packed-count")
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  })[character]);
}

function uniqueValues(key) {
  return [...new Set(prepItems.map((item) => item[key]))].sort();
}

function populateSelect(select, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}

function searchableText(item) {
  return [
    item.id,
    item.name,
    item.category,
    item.condition,
    item.urgency,
    item.status,
    item.packingLocation,
    item.summary,
    item.riskNote,
    item.nextAction
  ].join(" ").toLowerCase();
}

function searchTerms() {
  return state.search
    .trim()
    .toLowerCase()
    .split(/[,\s]+/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function getMatches() {
  const terms = searchTerms();

  return prepItems.filter((item) => {
    const haystack = searchableText(item);
    const matchesQuery = terms.length === 0 || terms.some((term) => haystack.includes(term));
    const matchesCategory = state.category === "all" || item.category === state.category;
    const matchesUrgency = state.urgency === "all" || item.urgency === state.urgency;
    const matchesStatus = state.status === "all" || item.status === state.status;
    const matchesCondition = state.condition === "all" || item.condition === state.condition;

    return matchesQuery && matchesCategory && matchesUrgency && matchesStatus && matchesCondition;
  });
}

function hasActiveFilters() {
  return state.search.trim() !== ""
    || state.category !== "all"
    || state.urgency !== "all"
    || state.status !== "all"
    || state.condition !== "all";
}

function statusClass(status) {
  if (status === "Ready") return "pill pill--ready";
  if (status === "Needs action") return "pill pill--urgent";
  return "pill";
}

function urgencyClass(urgency) {
  return urgency === "Critical" ? "pill pill--urgent" : "pill";
}

function renderList(items) {
  elements.list.innerHTML = "";
  elements.empty.hidden = items.length > 0;
  elements.list.hidden = items.length === 0;
  elements.emptyCopy.textContent = state.search.trim()
    ? `No item matches "${state.search.trim()}". Search covers names, categories, trip conditions, packing locations, risk notes, and next actions.`
    : "No item matches the selected category, urgency, status, and trip condition. Reset the view to return to the full Tokyo trip checklist.";

  items.forEach((item) => {
    const listItem = document.createElement("div");
    listItem.setAttribute("role", "listitem");

    const card = document.createElement("button");
    card.type = "button";
    card.className = "prep-card";
    card.setAttribute("aria-pressed", String(item.id === state.selectedId));
    card.setAttribute("aria-label", `Select ${item.name}`);
    card.dataset.id = item.id;

    card.innerHTML = `
      <div class="prep-card__top">
        <h3>${escapeHtml(item.name)}</h3>
        <span class="${statusClass(item.status)}">${escapeHtml(item.status)}</span>
      </div>
      <p>${escapeHtml(item.summary)}</p>
      <div class="tag-row" aria-label="Item metadata">
        <span class="pill">${escapeHtml(item.category)}</span>
        <span class="${urgencyClass(item.urgency)}">${escapeHtml(item.urgency)}</span>
        <span class="pill">${escapeHtml(item.condition)}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      state.selectedId = item.id;
      render();
    });

    listItem.append(card);
    elements.list.append(listItem);
  });
}

function renderDetail(matches) {
  const selected = prepItems.find((item) => item.id === state.selectedId);
  const item = selected && matches.some((match) => match.id === selected.id) ? selected : matches[0];

  if (!item) {
    elements.detail.innerHTML = `
      <h2 id="detail-title">No item selected</h2>
      <p class="detail-summary">No prep item matches the current filters. Reset the view or broaden your search.</p>
    `;
    return;
  }

  state.selectedId = item.id;
  elements.detail.innerHTML = `
    <div>
      <h2 id="detail-title">${escapeHtml(item.name)}</h2>
      <p class="detail-summary">${escapeHtml(item.summary)}</p>
    </div>
    <div class="meta-row">
      <span class="pill">${escapeHtml(item.category)}</span>
      <span class="${urgencyClass(item.urgency)}">${escapeHtml(item.urgency)}</span>
      <span class="${statusClass(item.status)}">${escapeHtml(item.status)}</span>
    </div>
    <div class="detail-grid">
      <div class="detail-block">
        <span>Trip condition</span>
        <p>${escapeHtml(item.condition)}</p>
      </div>
      <div class="detail-block">
        <span>Packing location</span>
        <p>${escapeHtml(item.packingLocation)}</p>
      </div>
      <div class="detail-block">
        <span>Reason or risk</span>
        <p>${escapeHtml(item.riskNote)}</p>
      </div>
      <div class="detail-block">
        <span>Next prep action</span>
        <p>${escapeHtml(item.nextAction)}</p>
      </div>
    </div>
  `;
}

function renderSummary(items) {
  const actionable = items.filter((item) => item.status !== "Ready").length;
  const ready = items.filter((item) => item.status === "Ready").length;
  const noun = items.length === 1 ? "item" : "items";
  const activeFilters = [
    state.category,
    state.urgency,
    state.status,
    state.condition
  ].filter((value) => value !== "all");
  const searchLabel = searchTerms().length ? `search "${state.search.trim()}"` : "";
  const filterLabel = activeFilters.length ? activeFilters.join(", ") : "";
  const context = [searchLabel, filterLabel].filter(Boolean).join(" with ");

  elements.totalCount.textContent = String(items.length);
  elements.dueCount.textContent = String(actionable);
  elements.packedCount.textContent = String(ready);
  elements.resultSummary.textContent = context
    ? `Showing ${items.length} ${noun} for ${context}`
    : `Showing all ${items.length} ${noun}`;

  elements.reset.disabled = !hasActiveFilters();
  elements.reset.setAttribute("aria-disabled", String(!hasActiveFilters()));
  elements.emptyReset.disabled = !hasActiveFilters();
  elements.emptyReset.setAttribute("aria-disabled", String(!hasActiveFilters()));
}

function render() {
  const matches = getMatches();
  renderSummary(matches);
  renderDetail(matches);
  renderList(matches);
}

function resetView() {
  Object.assign(state, initialState);
  elements.search.value = state.search;
  elements.category.value = state.category;
  elements.urgency.value = state.urgency;
  elements.status.value = state.status;
  elements.condition.value = state.condition;
  render();
  elements.search.focus();
}

function handleFilterChange(event) {
  state[event.target.name] = event.target.value;
  render();
}

function init() {
  populateSelect(elements.category, uniqueValues("category"));
  populateSelect(elements.urgency, uniqueValues("urgency"));
  populateSelect(elements.status, uniqueValues("status"));
  populateSelect(elements.condition, uniqueValues("condition"));

  elements.search.addEventListener("input", (event) => {
    state.search = event.target.value;
    render();
  });

  document.querySelector("#filters").addEventListener("submit", (event) => {
    event.preventDefault();
  });

  elements.category.addEventListener("change", handleFilterChange);
  elements.urgency.addEventListener("change", handleFilterChange);
  elements.status.addEventListener("change", handleFilterChange);
  elements.condition.addEventListener("change", handleFilterChange);
  elements.reset.addEventListener("click", resetView);
  elements.emptyReset.addEventListener("click", resetView);

  render();
}

init();
