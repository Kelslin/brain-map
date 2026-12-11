const REGION_DATA = {
  frontal: {
    name: "Frontal Lobe",
    summary:
      "Located at the front of the brain, the frontal lobe acts as your executive control center—managing planning, focus, impulse control, and voluntary movement.",
    items: [
      "Decision-making, problem-solving, and task switching",
      "Sustained attention and working memory",
      "Voluntary motor control via the primary motor cortex"
    ],
    example:
      "Deciding which assignment to tackle first, resisting the urge to check your phone, and typing notes on a keyboard."
  },
  parietal: {
    name: "Parietal Lobe",
    summary:
      "Positioned near the top and back of the head, the parietal lobe processes physical touch, temperature, pain, and your body's position in space.",
    items: [
      "Integrating touch, pressure, and spatial orientation",
      "Hand-eye coordination and reaching for objects",
      "Supporting numerical reasoning and spatial navigation"
    ],
    example:
      "Feeling the texture of a warm mug without looking at it or navigating through a crowded hallway."
  },
  temporal: {
    name: "Temporal Lobe",
    summary:
      "Sitting behind the ears on both sides of the brain, the temporal lobe decodes sound, spoken language, and long-term factual memories.",
    items: [
      "Auditory processing of speech, rhythm, and pitch",
      "Language comprehension (Wernicke's area)",
      "Object and facial recognition"
    ],
    example:
      "Recognizing a friend's voice on a phone call or following lyrics in a familiar song."
  },
  occipital: {
    name: "Occipital Lobe",
    summary:
      "Located at the very back of the skull, the occipital lobe is dedicated to interpreting light, color, shape, and visual motion from the eyes.",
    items: [
      "Processing color, contrast, and depth perception",
      "Recognizing written letters, shapes, and visual patterns",
      "Tracking moving objects across your field of view"
    ],
    example:
      "Reading text on a screen, distinguishing color-coded labels, or spotting a bike approaching at a crosswalk."
  },
  limbic: {
    name: "Limbic System",
    summary:
      "Nestled deep beneath the cerebral cortex, the limbic system (including the amygdala and hippocampus) links emotions, stress responses, and memory.",
    items: [
      "Detecting emotional salience and triggering alertness (amygdala)",
      "Converting short-term experiences into lasting memories (hippocampus)",
      "Regulating motivation and emotional balance"
    ],
    example:
      "Feeling a burst of calm when hearing a comforting song or remembering where you parked your car."
  },
  cerebellum: {
    name: "Cerebellum",
    summary:
      "Tucked beneath the occipital lobe at the base of the brain, the cerebellum fine-tunes balance, posture, and smooth, practiced movements.",
    items: [
      "Coordinating timing and precision of muscle movements",
      "Maintaining physical balance and steady posture",
      "Automating procedural motor skills through repetition"
    ],
    example:
      "Riding a bicycle effortlessly, typing without looking at your fingers, or keeping steady rhythm while playing violin."
  }
};

const SCENARIO_DATA = {
  music: {
    name: "Playing a Musical Instrument",
    regions: ["frontal", "temporal", "cerebellum", "occipital"],
    summary:
      "Playing an instrument recruits a rapid feedback loop between reading notation, moving your hands with precision, and listening to your own pitch.",
    items: [
      "Frontal Lobe: Plans fingerings and controls deliberate hand movements",
      "Temporal Lobe: Monitors pitch, tone, and musical timing in real time",
      "Cerebellum: Coordinates fine motor rhythm and muscle memory",
      "Occipital Lobe: Decodes sheet music notes and measures on the page"
    ],
    example:
      "Sight-reading a new piece of music while adjusting finger placement to stay in tune."
  },
  exam: {
    name: "Feeling Pre-Exam Anxiety",
    regions: ["limbic", "frontal", "temporal"],
    summary:
      "Before a big test, the brain balances emotional alertness with active memory recall so you can stay focused under pressure.",
    items: [
      "Limbic System: Amygdala signals heightened alertness while hippocampus retrieves studied facts",
      "Frontal Lobe: Works to regulate worry, manage time, and organize your written response",
      "Temporal Lobe: Helps decode written exam prompts and recall verbal concepts"
    ],
    example:
      "Taking a slow breath to settle your nerves before outlining an essay question."
  },
  language: {
    name: "Learning a New Language",
    regions: ["temporal", "frontal", "limbic"],
    summary:
      "Acquiring new vocabulary and grammar strengthens connections between auditory recognition, speech production, and memory storage.",
    items: [
      "Temporal Lobe: Distinguishes unfamiliar speech sounds and stores word meanings",
      "Frontal Lobe: Forms new sentences (Broca's area) and switches between languages",
      "Limbic System: Hippocampus encodes new vocabulary during study and sleep"
    ],
    example:
      "Listening to a conversation in Korean and assembling a response using newly learned grammar."
  },
  cooking: {
    name: "Cooking a Familiar Recipe",
    regions: ["frontal", "parietal", "occipital", "cerebellum"],
    summary:
      "Cooking blends multi-step planning with hands-on sensory feedback, spatial awareness, and practiced motor routines.",
    items: [
      "Frontal Lobe: Sequences steps and tracks cooking timers",
      "Parietal Lobe: Gauges knife pressure, heat, and ingredient textures",
      "Occipital Lobe: Monitors visual cues like browning or simmering",
      "Cerebellum: Guides steady, rhythmic chopping and stirring motions"
    ],
    example:
      "Prepping ingredients smoothly while keeping an eye on a simmering pot."
  }
};

// DOM References
const svgRegions = document.querySelectorAll(".brain-region");
const regionPills = document.querySelectorAll("#panel-regions .pill-btn");
const scenarioPills = document.querySelectorAll(".scenario-btn");
const tabs = document.querySelectorAll('[role="tab"]');
const panels = document.querySelectorAll('[role="tabpanel"]');

const detailBadge = document.getElementById("detail-badge");
const detailTitle = document.getElementById("detail-title");
const detailSummary = document.getElementById("detail-summary");
const listHeading = document.getElementById("list-heading");
const detailList = document.getElementById("detail-list");
const detailExample = document.getElementById("detail-example");
const srStatus = document.getElementById("sr-status");

const infoCard = document.getElementById("info-card");
const scenarioTags = document.getElementById("scenario-tags");

const aboutBtn = document.getElementById("about-btn");
const aboutPanel = document.getElementById("about-panel");
const resetBtn = document.getElementById("reset-btn");

// Render Single Brain Region
function selectRegion(regionKey, announce = true) {
  const data = REGION_DATA[regionKey];
  if (!data) return;

  // Update SVG regions
  svgRegions.forEach((el) => {
    const isMatch = el.dataset.region === regionKey;
    el.classList.toggle("is-active", isMatch);
    el.classList.remove("is-dimmed");
    el.setAttribute("aria-pressed", String(isMatch));
  });

  // Update Region Quick-Select Pills
  regionPills.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.region === regionKey));
  });

  // Clear Scenario Pills
  scenarioPills.forEach((btn) => btn.setAttribute("aria-pressed", "false"));

  // Update Detail Panel & Match Active Region Color
  infoCard.dataset.activeRegion = regionKey;
  scenarioTags.hidden = true;
  scenarioTags.innerHTML = "";
  detailBadge.textContent = `Brain Region • ${data.name}`;
  detailTitle.textContent = data.name;
  detailSummary.textContent = data.summary;
  listHeading.textContent = "Core Functions";
  detailList.innerHTML = data.items.map((item) => `<li>${item}</li>`).join("");
  detailExample.textContent = data.example;

  if (announce) {
    srStatus.textContent = `Selected ${data.name}. ${data.summary}`;
  }
}

// Render Multi-Region Scenario
function selectScenario(scenarioKey) {
  const data = SCENARIO_DATA[scenarioKey];
  if (!data) return;

  // Highlight active network regions and dim non-active regions
  svgRegions.forEach((el) => {
    const isActive = data.regions.includes(el.dataset.region);
    el.classList.toggle("is-active", isActive);
    el.classList.toggle("is-dimmed", !isActive);
    el.setAttribute("aria-pressed", String(isActive));
  });

  // Update Scenario Pills
  scenarioPills.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.scenario === scenarioKey));
  });

  // Clear Single Region Pills
  regionPills.forEach((btn) => btn.setAttribute("aria-pressed", "false"));

  // Update Detail Panel & Render Color-Matched Region Chips
  infoCard.dataset.activeRegion = "scenario";
  scenarioTags.hidden = false;
  scenarioTags.innerHTML = data.regions
    .map((key) => `<span class="region-chip" data-chip-region="${key}">${REGION_DATA[key].name}</span>`)
    .join("");
  detailBadge.textContent = `Everyday Activity (${data.regions.length} Active Regions)`;
  detailTitle.textContent = data.name;
  detailSummary.textContent = data.summary;
  listHeading.textContent = "Active Neural Network";
  detailList.innerHTML = data.items.map((item) => `<li>${item}</li>`).join("");
  detailExample.textContent = data.example;

  srStatus.textContent = `Scenario selected: ${data.name}. Highlighting ${data.regions.length} connected brain regions.`;
}

// Switch Between Tabs (with Roving Tabindex for Arrow Key Navigation)
function activateTab(selectedTab) {
  tabs.forEach((tab) => {
    const isSelected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(isSelected));
    tab.setAttribute("tabindex", isSelected ? "0" : "-1");
  });

  panels.forEach((panel) => {
    panel.hidden = panel.id !== selectedTab.getAttribute("aria-controls");
  });

  if (selectedTab.id === "tab-regions") {
    selectRegion("frontal");
  } else {
    selectScenario("music");
  }
}

// Event Listeners: SVG Regions (Click + Keyboard Enter/Space)
svgRegions.forEach((regionEl) => {
  regionEl.addEventListener("click", () => {
    // Switch back to region tab visual state if user clicks a single region directly
    tabs.forEach((t) => {
      const isRegTab = t.id === "tab-regions";
      t.setAttribute("aria-selected", String(isRegTab));
      t.setAttribute("tabindex", isRegTab ? "0" : "-1");
    });
    document.getElementById("panel-regions").hidden = false;
    document.getElementById("panel-scenarios").hidden = true;

    selectRegion(regionEl.dataset.region);
  });

  regionEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      regionEl.click();
    }
  });
});

// Event Listeners: Region Pills
regionPills.forEach((btn) => {
  btn.addEventListener("click", () => selectRegion(btn.dataset.region));
});

// Event Listeners: Scenario Pills
scenarioPills.forEach((btn) => {
  btn.addEventListener("click", () => selectScenario(btn.dataset.scenario));
});

// Event Listeners: Accessible Tablist (Click + Arrow Left/Right)
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));

  tab.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextIndex = e.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      activateTab(tabs[nextIndex]);
    }
  });
});

// Event Listener: About Drawer Toggle
aboutBtn.addEventListener("click", () => {
  const isExpanded = aboutBtn.getAttribute("aria-expanded") === "true";
  aboutBtn.setAttribute("aria-expanded", String(!isExpanded));
  aboutPanel.hidden = isExpanded;
});

// Event Listener: Reset Button
resetBtn.addEventListener("click", () => {
  const regionTab = document.getElementById("tab-regions");
  activateTab(regionTab);
  srStatus.textContent = "Selection reset to Frontal Lobe.";
});