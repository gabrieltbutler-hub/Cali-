const workflow = [
  "Dashboard",
  "Project intake",
  "Comparison",
  "Product detail",
  "Shortlist and approval",
  "Substitution",
  "Export",
];

const products = [
  {
    id: "FLR-001",
    brand: "Armstrong Flooring",
    product: "Natural Creations",
    type: "Commercial LVT",
    origin: "USA",
    costTier: "$$$",
    leadDays: 28,
    hpd: "yes",
    epd: "yes",
    lowVoc: "yes",
    floorScore: "yes",
    indoorHealth: 5,
    carbon: 4,
    docs: 5,
    resilience: 3,
    delivery: 3,
    caFit: 1,
    substitutionRisk: 0,
    confidence: "mixed",
    manufacturerUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/lvt-luxury-flooring/natural-creations.html",
    sustainabilityUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/lvt-luxury-flooring/natural-creations.html",
  },
  {
    id: "FLR-002",
    brand: "Armstrong Flooring",
    product: "Unify",
    type: "Commercial LVT",
    origin: "USA",
    costTier: "$$$",
    leadDays: 28,
    hpd: "yes",
    epd: "yes",
    lowVoc: "yes",
    floorScore: "yes",
    indoorHealth: 5,
    carbon: 4,
    docs: 5,
    resilience: 3,
    delivery: 3,
    caFit: 1,
    substitutionRisk: 0,
    confidence: "mixed",
    manufacturerUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/lvt-luxury-flooring/unify.html",
    sustainabilityUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/lvt-luxury-flooring/unify.html",
  },
  {
    id: "FLR-003",
    brand: "Armstrong Flooring",
    product: "Duo",
    type: "Commercial LVT",
    origin: "USA",
    costTier: "$$",
    leadDays: 24,
    hpd: "yes",
    epd: "yes",
    lowVoc: "yes",
    floorScore: "yes",
    indoorHealth: 5,
    carbon: 4,
    docs: 5,
    resilience: 3,
    delivery: 4,
    caFit: 1,
    substitutionRisk: 0,
    confidence: "mixed",
    manufacturerUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/lvt-luxury-flooring/duo.html",
    sustainabilityUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/lvt-luxury-flooring/duo.html",
  },
  {
    id: "FLR-004",
    brand: "Armstrong Flooring",
    product: "Terra",
    type: "Commercial LVT",
    origin: "USA",
    costTier: "$$",
    leadDays: 24,
    hpd: "yes",
    epd: "unknown",
    lowVoc: "yes",
    floorScore: "yes",
    indoorHealth: 4,
    carbon: 3,
    docs: 4,
    resilience: 3,
    delivery: 4,
    caFit: 1,
    substitutionRisk: 0,
    confidence: "mixed",
    manufacturerUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/lvt-luxury-flooring/terra.html",
    sustainabilityUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/lvt-luxury-flooring/terra.html",
  },
  {
    id: "FLR-005",
    brand: "Armstrong Flooring",
    product: "Safety Zone Tile",
    type: "Slip-retardant flooring",
    origin: "USA",
    costTier: "$$",
    leadDays: 30,
    hpd: "yes",
    epd: "yes",
    lowVoc: "yes",
    floorScore: "yes",
    indoorHealth: 5,
    carbon: 4,
    docs: 5,
    resilience: 4,
    delivery: 3,
    caFit: 1,
    substitutionRisk: 0,
    confidence: "mixed",
    manufacturerUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/srf/safety-zone.html",
    sustainabilityUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/srf/safety-zone.html",
  },
  {
    id: "FLR-006",
    brand: "Armstrong Flooring",
    product: "Excelon SDT Static Control Flooring",
    type: "Static-control tile",
    origin: "USA",
    costTier: "$$",
    leadDays: 30,
    hpd: "yes",
    epd: "yes",
    lowVoc: "yes",
    floorScore: "yes",
    indoorHealth: 5,
    carbon: 4,
    docs: 5,
    resilience: 4,
    delivery: 3,
    caFit: 1,
    substitutionRisk: 0,
    confidence: "mixed",
    manufacturerUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/esd/static-dissp-excelon-sdt.html",
    sustainabilityUrl:
      "https://www.armstrongflooring.com/commercial/en-us/products/esd/static-dissp-excelon-sdt.html",
  },
  {
    id: "FLR-007",
    brand: "Mannington Commercial",
    product: "Spacia Wood",
    type: "Commercial LVT",
    origin: "unknown",
    costTier: "$$$",
    leadDays: 35,
    hpd: "yes",
    epd: "yes",
    lowVoc: "yes",
    floorScore: "yes",
    indoorHealth: 5,
    carbon: 4,
    docs: 5,
    resilience: 3,
    delivery: 2,
    caFit: 0,
    substitutionRisk: 0,
    confidence: "mixed",
    manufacturerUrl:
      "https://www.w.manningtoncommercial.com/products/hard-surface/lvt/spacia-wood/",
    sustainabilityUrl:
      "https://www.w.manningtoncommercial.com/products/hard-surface/lvt/spacia-wood/",
  },
  {
    id: "FLR-008",
    brand: "Mannington Commercial",
    product: "Presidio",
    type: "Commercial LVT",
    origin: "unknown",
    costTier: "$$",
    leadDays: 28,
    hpd: "yes",
    epd: "yes",
    lowVoc: "yes",
    floorScore: "yes",
    indoorHealth: 5,
    carbon: 4,
    docs: 5,
    resilience: 3,
    delivery: 3,
    caFit: 0,
    substitutionRisk: 0,
    confidence: "mixed",
    manufacturerUrl:
      "https://www.manningtoncommercial.com/products/hard-surface/lvt/presidio-2/",
    sustainabilityUrl:
      "https://www.manningtoncommercial.com/products/hard-surface/lvt/presidio-2/",
  },
  {
    id: "FLR-009",
    brand: "Mannington Commercial",
    product: "Strand",
    type: "Commercial LVT",
    origin: "unknown",
    costTier: "$$",
    leadDays: 28,
    hpd: "yes",
    epd: "yes",
    lowVoc: "yes",
    floorScore: "yes",
    indoorHealth: 5,
    carbon: 4,
    docs: 5,
    resilience: 3,
    delivery: 3,
    caFit: 0,
    substitutionRisk: 0,
    confidence: "mixed",
    manufacturerUrl:
      "https://www.manningtoncommercial.com/products/hard-surface/lvt/strand/",
    sustainabilityUrl:
      "https://www.manningtoncommercial.com/products/hard-surface/lvt/strand/",
  },
  {
    id: "FLR-010",
    brand: "Mannington Commercial",
    product: "Structure",
    type: "Commercial LVT",
    origin: "unknown",
    costTier: "$$",
    leadDays: 28,
    hpd: "yes",
    epd: "yes",
    lowVoc: "yes",
    floorScore: "yes",
    indoorHealth: 5,
    carbon: 4,
    docs: 5,
    resilience: 3,
    delivery: 3,
    caFit: 0,
    substitutionRisk: 0,
    confidence: "mixed",
    manufacturerUrl:
      "https://www.manningtoncommercial.com/products/hard-surface/lvt/structure/",
    sustainabilityUrl:
      "https://www.manningtoncommercial.com/products/hard-surface/lvt/structure/",
  },
  {
    id: "FLR-011",
    brand: "Interface",
    product: "Brushed Lines 4.5 mm",
    type: "Commercial LVT",
    origin: "unknown",
    costTier: "$$$",
    leadDays: 35,
    hpd: "unknown",
    epd: "yes",
    lowVoc: "unknown",
    floorScore: "unknown",
    indoorHealth: 3,
    carbon: 4,
    docs: 3,
    resilience: 3,
    delivery: 2,
    caFit: 0,
    substitutionRisk: -1,
    confidence: "mixed",
    manufacturerUrl: "https://www.interface.com/CA/en-CA/products/A016R",
    sustainabilityUrl: "https://www.interface.com/CA/en-CA/sustainability/epds.html",
  },
  {
    id: "FLR-012",
    brand: "Interface",
    product: "Textured Stones 4.5 mm",
    type: "Commercial LVT",
    origin: "unknown",
    costTier: "$$$",
    leadDays: 35,
    hpd: "unknown",
    epd: "yes",
    lowVoc: "unknown",
    floorScore: "unknown",
    indoorHealth: 3,
    carbon: 4,
    docs: 3,
    resilience: 3,
    delivery: 2,
    caFit: 0,
    substitutionRisk: -1,
    confidence: "mixed",
    manufacturerUrl: "https://www.interface.com/CA/en-CA/products/A003R/",
    sustainabilityUrl: "https://www.interface.com/CA/en-CA/sustainability/epds.html",
  },
  {
    id: "FLR-013",
    brand: "Mohawk Group",
    product: "Pattern of Time",
    type: "Commercial LVT",
    origin: "USA",
    costTier: "$$$",
    leadDays: 35,
    hpd: "unknown",
    epd: "yes",
    lowVoc: "yes",
    floorScore: "yes",
    indoorHealth: 4,
    carbon: 4,
    docs: 4,
    resilience: 3,
    delivery: 2,
    caFit: 1,
    substitutionRisk: 0,
    confidence: "mixed",
    manufacturerUrl:
      "https://www.mohawkgroup.com/products/hard-surface/collections/large-local?sortPlp=all",
    sustainabilityUrl:
      "https://www.mohawkgroup.com/press-releases/latest-press-releases/pattern-of-time-launch-2",
  },
];

const state = {
  projectStarted: false,
  currentScreen: "dashboard",
  shortlist: ["FLR-003", "FLR-001"],
  approvedProductId: "FLR-003",
  selectedProductId: "FLR-003",
  substitutionTrigger: "delivery",
  substitutionNotes:
    "Original approved product lead time slipped beyond the installation window. Recommend alternates that preserve health and documentation intent.",
  project: {
    name: "Bascom Gateway Apartments",
    city: "San Jose, California",
    buildingType: "Multifamily residential",
    category: "Flooring",
    stage: "Schematic design",
    targetLeadTime: 28,
    priorities: {
      indoorHealth: 5,
      carbon: 4,
      docs: 5,
      resilience: 3,
      delivery: 4,
    },
  },
};

const screens = [
  { id: "dashboard", label: "Dashboard" },
  { id: "intake", label: "Project intake" },
  { id: "comparison", label: "Comparison" },
  { id: "detail", label: "Product detail" },
  { id: "approval", label: "Approvals" },
  { id: "substitution", label: "Substitution" },
  { id: "export", label: "Export" },
];

const confidenceOrder = { low: 0, mixed: 1, medium: 2, high: 3 };
const costScoreMap = { "$": 5, "$$": 4, "$$$": 3, "$$$$": 2 };

function computeProductEvaluation(product) {
  const warnings = [];
  const evidence = [];
  let confidence = product.confidence === "high" ? 3 : product.confidence === "low" ? 1 : 2;
  let docsScore = product.docs;
  let healthScore = product.indoorHealth;
  let carbonScore = product.carbon;
  let deliveryScore = product.delivery;

  if (product.hpd !== "yes") {
    healthScore = Math.max(1, healthScore - 1);
    confidence -= 1;
    warnings.push("HPD or equivalent health evidence is missing. Indoor-health score is reduced and flagged with caution.");
  } else {
    evidence.push("HPD documentation is present.");
  }

  if (product.lowVoc !== "yes") {
    healthScore = Math.max(1, healthScore - 1);
    confidence -= 1;
    warnings.push("Low-emissions evidence is incomplete. California indoor-air caution applied.");
  } else {
    evidence.push("Low-emissions or CDPH-aligned evidence is present.");
  }

  if (product.epd !== "yes") {
    carbonScore = Math.max(1, carbonScore - 1);
    confidence -= 1;
    warnings.push("EPD or carbon evidence is missing. Carbon score and recommendation confidence are reduced.");
  } else {
    evidence.push("EPD or carbon evidence is present.");
  }

  if (product.hpd === "yes" && product.epd === "yes" && product.lowVoc === "yes") {
    confidence += 1;
  }

  if (product.docs <= 3) {
    docsScore = Math.max(1, docsScore - 1);
    confidence -= 1;
    warnings.push("Documentation is incomplete. Product cannot qualify as high-confidence.");
  } else {
    evidence.push("Documentation package is strong enough for approval review.");
  }

  if (product.leadDays === "unknown" || Number.isNaN(Number(product.leadDays))) {
    deliveryScore = Math.max(1, deliveryScore - 1);
    confidence -= 1;
    warnings.push("Lead time is unknown. Delivery fit is scored cautiously.");
  } else if (product.leadDays > state.project.targetLeadTime) {
    deliveryScore = Math.max(1, deliveryScore - 1);
    warnings.push("Current lead time exceeds the project's preferred window.");
  }

  const weights = state.project.priorities;
  const weightedBase =
    healthScore * weights.indoorHealth +
    carbonScore * weights.carbon +
    docsScore * weights.docs +
    product.resilience * weights.resilience +
    deliveryScore * weights.delivery;
  const weightTotal = Object.values(weights).reduce((sum, value) => sum + value, 0);
  const normalized = weightedBase / weightTotal;
  const costAdjustment = (costScoreMap[product.costTier] || 3) * 0.18;
  const californiaAdjustment = product.caFit * 0.35;
  const substitutionAdjustment = product.substitutionRisk * 0.15;
  const finalScore = Number((normalized + costAdjustment + californiaAdjustment + substitutionAdjustment).toFixed(2));

  let confidenceLabel = "medium";
  if (confidence <= 0) {
    confidenceLabel = "low";
  } else if (confidence === 1) {
    confidenceLabel = "mixed";
  } else if (confidence >= 3 && docsScore >= 4 && product.hpd === "yes" && product.epd === "yes" && product.lowVoc === "yes") {
    confidenceLabel = "high";
  }

  const recommendationState =
    confidenceLabel === "low" ? "recommended-with-caution" : confidenceLabel === "mixed" ? "mixed-evidence" : "high-confidence";

  return {
    ...product,
    adjustedIndoorHealth: healthScore,
    adjustedCarbon: carbonScore,
    adjustedDocs: docsScore,
    adjustedDelivery: deliveryScore,
    finalScore,
    confidenceLabel,
    recommendationState,
    warnings,
    evidence,
  };
}

function getRankedProducts() {
  return products
    .map(computeProductEvaluation)
    .sort((a, b) => {
      if (b.finalScore !== a.finalScore) return b.finalScore - a.finalScore;
      return confidenceOrder[b.confidenceLabel] - confidenceOrder[a.confidenceLabel];
    })
    .map((product, index) => ({ ...product, rank: index + 1 }));
}

function getSelectedProduct() {
  return getRankedProducts().find((product) => product.id === state.selectedProductId) || getRankedProducts()[0];
}

function getApprovedProduct() {
  return getRankedProducts().find((product) => product.id === state.approvedProductId) || null;
}

function getSubstitutionAlternates() {
  const approved = getApprovedProduct();
  if (!approved) return [];

  return getRankedProducts()
    .filter((product) => product.id !== approved.id)
    .map((product) => {
      let continuity = 0;
      if (product.type === approved.type) continuity += 2;
      if (product.costTier === approved.costTier) continuity += 1;
      if (product.origin === approved.origin) continuity += 1;
      const riskPenalty = product.substitutionRisk < 0 ? 1 : 0;
      const tradeoffScore = Number((product.finalScore + continuity * 0.22 - riskPenalty * 0.3).toFixed(2));
      const tradeoffs = [];
      if (product.adjustedIndoorHealth < approved.adjustedIndoorHealth) {
        tradeoffs.push("Indoor-health score is lower than the approved product.");
      }
      if (product.adjustedCarbon < approved.adjustedCarbon) {
        tradeoffs.push("Carbon documentation is weaker than the approved product.");
      }
      if (product.adjustedDelivery > approved.adjustedDelivery) {
        tradeoffs.push("Delivery fit improves against the current schedule.");
      }
      if (product.caFit < approved.caFit) {
        tradeoffs.push("California-fit modifier is weaker.");
      }
      return { ...product, tradeoffScore, tradeoffs };
    })
    .sort((a, b) => b.tradeoffScore - a.tradeoffScore)
    .slice(0, 3);
}

function render() {
  renderShell();
  renderProjectSnapshot();
  renderDashboard();
  renderIntake();
  renderComparison();
  renderDetail();
  renderApproval();
  renderSubstitution();
  renderExport();
  updateScreenVisibility();
}

function renderShell() {
  const appShell = document.querySelector(".app-shell");
  const sidebar = document.querySelector(".sidebar");
  const hero = document.getElementById("heroStrip");
  const tabs = document.getElementById("sectionTabs");
  const topbarActions = document.getElementById("topbarActions");
  const showFlowChrome = state.projectStarted && state.currentScreen !== "dashboard";

  appShell.classList.toggle("has-sidebar", showFlowChrome);
  sidebar.style.display = showFlowChrome ? "flex" : "none";
  hero.classList.toggle("hidden", !showFlowChrome || state.currentScreen === "intake");
  tabs.classList.toggle("hidden", !showFlowChrome || state.currentScreen === "intake");

  if (showFlowChrome && state.currentScreen !== "intake") {
    renderHeroMetrics();
  } else {
    document.getElementById("heroMetrics").innerHTML = "";
  }

  if (showFlowChrome && state.currentScreen !== "intake") {
    renderTabs();
  } else {
    tabs.innerHTML = "";
  }

  const actions = [];
  if (state.currentScreen === "intake") {
    actions.push('<button id="backToDashboardAction" class="ghost-button">Back to dashboard</button>');
  } else if (state.currentScreen === "approval") {
    actions.push('<button id="substituteAction" class="accent-button">Run substitution</button>');
  } else if (state.currentScreen === "substitution") {
    actions.push('<button id="exportAction" class="accent-button">Continue to export</button>');
  } else if (state.currentScreen === "export") {
    actions.push('<button id="dashboardAction" class="ghost-button">Back to dashboard</button>');
  }
  topbarActions.innerHTML = actions.join("");

  const backToDashboardAction = document.getElementById("backToDashboardAction");
  if (backToDashboardAction) {
    backToDashboardAction.addEventListener("click", () => {
      state.projectStarted = false;
      state.currentScreen = "dashboard";
      render();
    });
  }

  const substituteAction = document.getElementById("substituteAction");
  if (substituteAction) {
    substituteAction.addEventListener("click", () => {
      state.currentScreen = "substitution";
      render();
    });
  }

  const exportAction = document.getElementById("exportAction");
  if (exportAction) {
    exportAction.addEventListener("click", () => {
      state.currentScreen = "export";
      render();
    });
  }

  const dashboardAction = document.getElementById("dashboardAction");
  if (dashboardAction) {
    dashboardAction.addEventListener("click", () => {
      state.projectStarted = false;
      state.currentScreen = "dashboard";
      render();
    });
  }
}

function renderProjectSnapshot() {
  const approved = getApprovedProduct();
  document.getElementById("projectSnapshot").innerHTML = `
    <div class="pill-row">
      <span class="badge good">${state.project.city}</span>
      <span class="badge neutral">${state.project.category}</span>
      <span class="badge alert">Lead target ${state.project.targetLeadTime} days</span>
    </div>
    <p><strong>${state.project.name}</strong><br />${state.project.buildingType}</p>
    <p class="microcopy">Primary priorities: indoor health ${state.project.priorities.indoorHealth}/5, documentation ${state.project.priorities.docs}/5, delivery ${state.project.priorities.delivery}/5.</p>
    <p class="status-note">Approved product: ${approved ? `${approved.brand} ${approved.product}` : "None selected yet"}</p>
  `;
}

function renderHeroMetrics() {
  const ranked = getRankedProducts();
  const approved = getApprovedProduct();
  const metrics = [
    { label: "Seed products", value: ranked.length, note: "Manual dataset first" },
    { label: "Top confidence", value: ranked.filter((item) => item.confidenceLabel === "high").length, note: "Eligible for strong recommendation" },
    { label: "Current approval", value: approved ? approved.finalScore.toFixed(2) : "None", note: approved ? approved.recommendationState : "Awaiting choice" },
  ];

  document.getElementById("heroMetrics").innerHTML = metrics
    .map(
      (metric, index) => `
        <article class="metric-card" style="animation-delay:${index * 60}ms">
          <p>${metric.label}</p>
          <h4>${metric.value}</h4>
          <p>${metric.note}</p>
        </article>
      `
    )
    .join("");
}

function renderTabs() {
  const tabs = document.getElementById("sectionTabs");
  const visibleTabs = screens.filter((screen) => screen.id !== "dashboard" && (screen.id !== "export" || state.currentScreen === "export"));
  tabs.innerHTML = visibleTabs
    .map(
      (screen) => `
        <button class="chip-button ${screen.id === state.currentScreen ? "is-active" : ""}" data-screen="${screen.id}">
          ${screen.label}
        </button>
      `
    )
    .join("");

  tabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.currentScreen = button.dataset.screen;
      render();
    });
  });
}

function renderDashboard() {
  const ranked = getRankedProducts();
  const approved = getApprovedProduct();
  const alerts = ranked.filter((item) => item.confidenceLabel !== "high").length;
  document.getElementById("screen-dashboard").innerHTML = `
    <div class="home-grid">
      <article class="project-card">
        <p class="eyebrow">Main page</p>
        <h3 class="home-card-title">Dashboard</h3>
        <p class="microcopy">Start a new residential project, then move through the decision workflow inside the project itself.</p>
        <div class="badge-row">
          <span class="badge good">California-first flooring prototype</span>
          <span class="badge neutral">Manual seed dataset loaded</span>
        </div>
        <div class="dashboard-callout">
          <button class="mini-button is-primary" id="dashboardNewProject">New project</button>
          <p class="microcopy">Selecting “New project” opens the workflow setup and explains how the software guides approval, backup alternates, and export.</p>
        </div>
      </article>

      <article class="project-card">
        <p class="eyebrow">Sample project</p>
        <h3>${state.project.name}</h3>
        <p>${state.project.city} • ${state.project.buildingType}</p>
        <div class="badge-row">
          <span class="badge alert">${alerts} products need caution handling</span>
          <span class="badge neutral">${getSubstitutionAlternates().length} alternate recommendations ready</span>
          <span class="badge good">${approved ? approved.product : "No approval yet"}</span>
        </div>
        <div class="inline-actions">
          <button class="mini-button" id="openSampleProject">Open sample project</button>
        </div>
      </article>
    </div>
  `;

  document.getElementById("dashboardNewProject").addEventListener("click", () => {
    state.projectStarted = true;
    state.currentScreen = "intake";
    render();
  });

  document.getElementById("openSampleProject").addEventListener("click", () => {
    state.projectStarted = true;
    state.currentScreen = "comparison";
    render();
  });
}

function renderInlineWorkflow(activeScreenId) {
  const flowScreens = screens.filter((screen) => screen.id !== "dashboard");
  return `
    <ol class="workflow-steps-inline">
      ${flowScreens
        .map((screen, index) => {
          const isActive = screen.id === activeScreenId;
          return `
            <li class="workflow-step ${isActive ? "is-active" : ""}">
              <span class="step-number">${index + 1}</span>
              <span>${screen.label}</span>
            </li>
          `;
        })
        .join("")}
    </ol>
  `;
}

function renderIntake() {
  const screen = document.getElementById("screen-intake");
  screen.innerHTML = `
    <div class="intro-layout">
      <article class="input-card">
        <p class="eyebrow">Purpose</p>
        <h3>What this software does</h3>
        <p class="microcopy">This tool helps a California residential project team compare flooring products, approve one choice, and keep backup alternates ready if delivery, documentation, or fit changes later.</p>
        <p class="microcopy">The first version is manual-dataset-first, with source-backed product evidence and confidence labels so API data can replace manual fields later without changing the model.</p>
      </article>

      <article class="input-card">
        <p class="eyebrow">Workflow</p>
        <h3>Project flow</h3>
        ${renderInlineWorkflow("intake")}
      </article>
    </div>

    <div class="intake-grid">
      <article class="input-card">
        <p class="eyebrow">New project</p>
        <h3>Project intake</h3>
        <div class="field-grid">
          <label>Project name<input id="projectName" type="text" value="${state.project.name}" /></label>
          <label>City<input id="projectCity" type="text" value="${state.project.city}" /></label>
          <label>Building type<input id="projectBuildingType" type="text" value="${state.project.buildingType}" /></label>
          <label>Category
            <select id="projectCategory">
              <option ${state.project.category === "Flooring" ? "selected" : ""}>Flooring</option>
            </select>
          </label>
        </div>
      </article>

      <article class="input-card">
        <p class="eyebrow">Set priorities</p>
        <h3>Decision weights</h3>
        <div id="priorityControls"></div>
        <div class="control-row">
          <button id="resetPriorities" class="mini-button">Reset weights</button>
          <button id="saveIntake" class="mini-button is-primary">Start project</button>
        </div>
      </article>
    </div>
  `;

  const labels = {
    indoorHealth: "Indoor health",
    carbon: "Carbon",
    docs: "Documentation",
    resilience: "Resilience",
    delivery: "Delivery fit",
  };

  const template = document.getElementById("prioritySliderTemplate");
  const controls = screen.querySelector("#priorityControls");
  Object.entries(state.project.priorities).forEach(([key, value]) => {
    const fragment = template.content.cloneNode(true);
    const wrapper = fragment.querySelector(".priority-control");
    const label = fragment.querySelector(".priority-label");
    const input = fragment.querySelector("input");
    const out = fragment.querySelector(".priority-value");
    label.textContent = labels[key];
    input.value = value;
    input.dataset.key = key;
    out.textContent = `${value}/5`;
    input.addEventListener("input", () => {
      state.project.priorities[key] = Number(input.value);
      out.textContent = `${input.value}/5`;
      renderHeroMetrics();
    });
    controls.appendChild(fragment);
  });

  screen.querySelector("#resetPriorities").addEventListener("click", () => {
    state.project.priorities = { indoorHealth: 5, carbon: 4, docs: 5, resilience: 3, delivery: 4 };
    render();
  });

  screen.querySelector("#saveIntake").addEventListener("click", () => {
    state.project.name = screen.querySelector("#projectName").value.trim() || state.project.name;
    state.project.city = screen.querySelector("#projectCity").value.trim() || state.project.city;
    state.project.buildingType = screen.querySelector("#projectBuildingType").value.trim() || state.project.buildingType;
    state.project.category = screen.querySelector("#projectCategory").value;
    state.projectStarted = true;
    state.currentScreen = "comparison";
    render();
  });
}

function renderComparison() {
  const ranked = getRankedProducts();
  const selected = getSelectedProduct();
  document.getElementById("screen-comparison").innerHTML = `
    <p class="eyebrow">Compare products</p>
    <h3>Flooring comparison</h3>
    <p class="microcopy">Scores combine your current project priorities with fallback penalties for missing HPD, EPD, low-emissions evidence, documentation, or lead-time certainty.</p>
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Product</th>
            <th>Score</th>
            <th>Confidence</th>
            <th>Indoor health</th>
            <th>Carbon</th>
            <th>Docs</th>
            <th>Resilience</th>
            <th>Delivery</th>
            <th>CA fit</th>
            <th>Lead</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${ranked
            .map(
              (product) => `
                <tr class="${product.id === selected.id ? "is-selected" : ""}">
                  <td class="rank-cell">${product.rank}</td>
                  <td>
                    <div class="table-product">
                      <strong>${product.product}</strong>
                      <span>${product.brand}</span>
                      <span class="product-meta">${product.type} • ${product.id}</span>
                    </div>
                  </td>
                  <td>
                    <strong>${product.finalScore.toFixed(2)}</strong>
                    <div class="score-bar"><span style="width:${Math.min(100, product.finalScore * 18)}%"></span></div>
                  </td>
                  <td><span class="confidence-tag confidence-${product.confidenceLabel}">${product.confidenceLabel}</span></td>
                  <td>${product.adjustedIndoorHealth}/5</td>
                  <td>${product.adjustedCarbon}/5</td>
                  <td>${product.adjustedDocs}/5</td>
                  <td>${product.resilience}/5</td>
                  <td>${product.adjustedDelivery}/5</td>
                  <td>${product.caFit > 0 ? "Boost" : "Neutral"}</td>
                  <td>${product.leadDays} days</td>
                  <td>
                    <div class="inline-actions">
                      <button class="mini-button" data-select="${product.id}">Inspect</button>
                      <button class="mini-button ${state.shortlist.includes(product.id) ? "is-primary" : ""}" data-shortlist="${product.id}">
                        ${state.shortlist.includes(product.id) ? "Shortlisted" : "Shortlist"}
                      </button>
                    </div>
                  </td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  document.querySelectorAll("[data-select]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedProductId = button.dataset.select;
      state.currentScreen = "detail";
      render();
    });
  });

  document.querySelectorAll("[data-shortlist]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.shortlist;
      if (state.shortlist.includes(id)) {
        state.shortlist = state.shortlist.filter((item) => item !== id);
      } else {
        state.shortlist.push(id);
      }
      render();
    });
  });
}

function renderDetail() {
  const product = getSelectedProduct();
  document.getElementById("screen-detail").innerHTML = `
    <div class="detail-grid">
      <article>
        <p class="eyebrow">Product detail</p>
        <h3>${product.product}</h3>
        <p>${product.brand} • ${product.type} • ${product.origin} • ${product.costTier}</p>
        <div class="pill-row">
          <span class="source-tag">${product.id}</span>
          <span class="confidence-tag confidence-${product.confidenceLabel}">${product.confidenceLabel}</span>
          <span class="source-tag">${product.recommendationState}</span>
        </div>
        <p class="microcopy">Every source-backed field is stored separately from its computed score so future API integrations can overwrite raw evidence without changing the product model.</p>
        <div class="score-breakdown">
          <div class="score-pill"><span>Overall score</span><strong>${product.finalScore.toFixed(2)}</strong></div>
          <div class="score-pill"><span>Indoor health</span><strong>${product.adjustedIndoorHealth}/5</strong></div>
          <div class="score-pill"><span>Carbon</span><strong>${product.adjustedCarbon}/5</strong></div>
          <div class="score-pill"><span>Documentation</span><strong>${product.adjustedDocs}/5</strong></div>
          <div class="score-pill"><span>Resilience</span><strong>${product.resilience}/5</strong></div>
          <div class="score-pill"><span>Delivery fit</span><strong>${product.adjustedDelivery}/5</strong></div>
        </div>
      </article>

      <article>
        <p class="eyebrow">Evidence and notes</p>
        <h4>Source links</h4>
        <p><a class="muted-link" href="${product.manufacturerUrl}" target="_blank" rel="noreferrer">Manufacturer source</a></p>
        <p><a class="muted-link" href="${product.sustainabilityUrl}" target="_blank" rel="noreferrer">Sustainability source</a></p>
        <h4>Evidence captured</h4>
        <ul class="evidence-list">${product.evidence.map((note) => `<li>${note}</li>`).join("")}</ul>
        <h4>Caution notes</h4>
        <ul class="warning-list">${(product.warnings.length ? product.warnings : ["No caution notes on current evidence model."]).map((note) => `<li>${note}</li>`).join("")}</ul>
        <div class="approval-actions">
          <button class="mini-button ${state.shortlist.includes(product.id) ? "is-primary" : ""}" id="detailShortlist">
            ${state.shortlist.includes(product.id) ? "On shortlist" : "Add to shortlist"}
          </button>
          <button class="mini-button is-primary" id="detailApprove">Approve this product</button>
        </div>
      </article>
    </div>
  `;

  document.getElementById("detailShortlist").addEventListener("click", () => {
    if (state.shortlist.includes(product.id)) {
      state.shortlist = state.shortlist.filter((item) => item !== product.id);
    } else {
      state.shortlist.push(product.id);
    }
    render();
  });

  document.getElementById("detailApprove").addEventListener("click", () => {
    state.approvedProductId = product.id;
    if (!state.shortlist.includes(product.id)) state.shortlist.push(product.id);
    state.currentScreen = "approval";
    render();
  });
}

function renderApproval() {
  const approved = getApprovedProduct();
  const shortlist = getRankedProducts().filter((product) => state.shortlist.includes(product.id));
  document.getElementById("screen-approval").innerHTML = `
    <div class="approval-layout">
      <article class="decision-card">
        <p class="eyebrow">Approve product</p>
        <h3>${approved ? approved.product : "No product approved yet"}</h3>
        <p>${approved ? `${approved.brand} • ${approved.type} • ${approved.costTier}` : "Select a product from comparison or detail."}</p>
        ${
          approved
            ? `
              <div class="score-pill"><span>Approval score</span><strong>${approved.finalScore.toFixed(2)}</strong></div>
              <div class="score-pill"><span>Confidence</span><strong>${approved.confidenceLabel}</strong></div>
              <div class="score-pill"><span>Lead time</span><strong>${approved.leadDays} days</strong></div>
              <p class="microcopy">${approved.warnings[0] || "Current evidence package supports a stable approval path."}</p>
            `
            : `<p class="microcopy">No approval yet.</p>`
        }
      </article>

      <article>
        <p class="eyebrow">Shortlist</p>
        <h3>Saved options</h3>
        ${shortlist
          .map(
            (product) => `
              <div class="ranked-alt">
                <strong>${product.product}</strong>
                <span>${product.brand} • score ${product.finalScore.toFixed(2)} • ${product.confidenceLabel}</span>
                <div class="inline-actions">
                  <button class="mini-button" data-review="${product.id}">Open detail</button>
                  <button class="mini-button is-primary" data-approve="${product.id}">Approve</button>
                </div>
              </div>
            `
          )
          .join("")}
      </article>
    </div>
  `;

  document.querySelectorAll("[data-review]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedProductId = button.dataset.review;
      state.currentScreen = "detail";
      render();
    });
  });

  document.querySelectorAll("[data-approve]").forEach((button) => {
    button.addEventListener("click", () => {
      state.approvedProductId = button.dataset.approve;
      render();
    });
  });
}

function renderSubstitution() {
  const approved = getApprovedProduct();
  const alternates = getSubstitutionAlternates();
  document.getElementById("screen-substitution").innerHTML = `
    <div class="substitution-layout">
      <article>
        <p class="eyebrow">Run substitution</p>
        <h3>Trigger a substitution event</h3>
        <label>Failure mode
          <select id="triggerSelect">
            <option value="delivery" ${state.substitutionTrigger === "delivery" ? "selected" : ""}>Delivery failure</option>
            <option value="documentation" ${state.substitutionTrigger === "documentation" ? "selected" : ""}>Documentation failure</option>
            <option value="fit" ${state.substitutionTrigger === "fit" ? "selected" : ""}>Program fit failure</option>
          </select>
        </label>
        <label>Notes
          <textarea id="triggerNotes" rows="5">${state.substitutionNotes}</textarea>
        </label>
        <div class="control-row">
          <button id="applyTrigger" class="mini-button is-primary">Refresh alternates</button>
        </div>
        <p class="microcopy">Fallback rule: if evidence is missing, the system lowers category scores and recommendation confidence instead of auto-failing the product.</p>
      </article>

      <article>
        <p class="eyebrow">Alternate recommendations</p>
        <h3>${approved ? `Replacing ${approved.product}` : "No approved product selected"}</h3>
        ${alternates
          .map(
            (product, index) => `
              <div class="ranked-alt">
                <strong>${index + 1}. ${product.product}</strong>
                <span>${product.brand} • tradeoff score ${product.tradeoffScore.toFixed(2)} • ${product.confidenceLabel}</span>
                <div class="pill-row">
                  <span class="badge neutral">Indoor health ${product.adjustedIndoorHealth}/5</span>
                  <span class="badge neutral">Carbon ${product.adjustedCarbon}/5</span>
                  <span class="badge neutral">Docs ${product.adjustedDocs}/5</span>
                  <span class="badge alert">Lead ${product.leadDays} days</span>
                </div>
                <ul class="warning-list">${(product.tradeoffs.length ? product.tradeoffs : ["Closest overall replacement with minimal tradeoff drift."]).map((item) => `<li>${item}</li>`).join("")}</ul>
                <div class="inline-actions">
                  <button class="mini-button" data-select-alt="${product.id}">Inspect</button>
                  <button class="mini-button is-primary" data-approve-alt="${product.id}">Approve alternate</button>
                </div>
              </div>
            `
          )
          .join("")}
      </article>
    </div>
  `;

  document.getElementById("applyTrigger").addEventListener("click", () => {
    state.substitutionTrigger = document.getElementById("triggerSelect").value;
    state.substitutionNotes = document.getElementById("triggerNotes").value.trim();
    render();
  });

  document.querySelectorAll("[data-select-alt]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedProductId = button.dataset.selectAlt;
      state.currentScreen = "detail";
      render();
    });
  });

  document.querySelectorAll("[data-approve-alt]").forEach((button) => {
    button.addEventListener("click", () => {
      state.approvedProductId = button.dataset.approveAlt;
      if (!state.shortlist.includes(state.approvedProductId)) state.shortlist.push(state.approvedProductId);
      state.currentScreen = "approval";
      render();
    });
  });
}

function buildExportText() {
  const approved = getApprovedProduct();
  const alternates = getSubstitutionAlternates();
  const shortlist = getRankedProducts().filter((product) => state.shortlist.includes(product.id));
  return `California Residential Sustainability Decision Summary
Generated for: ${state.project.name}
Location: ${state.project.city}
Category: ${state.project.category}
Building type: ${state.project.buildingType}

Project priorities
- Indoor health: ${state.project.priorities.indoorHealth}/5
- Carbon: ${state.project.priorities.carbon}/5
- Documentation: ${state.project.priorities.docs}/5
- Resilience: ${state.project.priorities.resilience}/5
- Delivery fit: ${state.project.priorities.delivery}/5

Approved product
- ${approved.product} (${approved.brand})
- Score: ${approved.finalScore.toFixed(2)}
- Confidence: ${approved.confidenceLabel}
- Lead time: ${approved.leadDays} days
- Manufacturer URL: ${approved.manufacturerUrl}
- Sustainability URL: ${approved.sustainabilityUrl}

Shortlist
${shortlist.map((product) => `- ${product.product} | ${product.brand} | score ${product.finalScore.toFixed(2)} | ${product.confidenceLabel}`).join("\n")}

Substitution event
- Trigger: ${state.substitutionTrigger}
- Notes: ${state.substitutionNotes}

Recommended alternates
${alternates.map((product, index) => `${index + 1}. ${product.product} | ${product.brand} | tradeoff score ${product.tradeoffScore.toFixed(2)} | confidence ${product.confidenceLabel}`).join("\n")}
`;
}

function renderExport() {
  const exportText = buildExportText();
  document.getElementById("screen-export").innerHTML = `
    <div class="export-layout">
      <article>
        <p class="eyebrow">Export page</p>
        <h3>Project summary</h3>
        <p class="export-copy">This export is intentionally simple for the first demo: one project, one approved product, and backup alternates ready for a substitution event.</p>
        <div class="inline-actions">
          <button id="downloadExport" class="mini-button is-primary">Download .txt summary</button>
          <button id="copyExport" class="mini-button">Copy to clipboard</button>
        </div>
      </article>
      <article>
        <div class="export-output">${escapeHtml(exportText)}</div>
      </article>
    </div>
  `;

  document.getElementById("downloadExport").addEventListener("click", () => {
    const blob = new Blob([exportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "california-flooring-project-summary.txt";
    link.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("copyExport").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(exportText);
      document.getElementById("copyExport").textContent = "Copied";
    } catch (_error) {
      document.getElementById("copyExport").textContent = "Clipboard blocked";
    }
  });
}

function updateScreenVisibility() {
  screens.forEach((screen) => {
    const element = document.getElementById(`screen-${screen.id}`);
    element.classList.toggle("hidden", screen.id !== state.currentScreen);
  });

  const current = screens.find((screen) => screen.id === state.currentScreen);
  document.getElementById("viewTitle").textContent = current ? current.label : "Dashboard";
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

render();
