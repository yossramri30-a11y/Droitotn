const rights = window.DROITO_RIGHTS || [];
const sourceCatalog = window.DROITO_SOURCES || [];

const rightsPreviewGrid = document.querySelector("#rights-preview-grid");
const sourcesList = document.querySelector("#sources-list");

function uniqueSources(items) {
  const seen = new Set();

  return items.filter((item) => {
    if (seen.has(item.url)) {
      return false;
    }

    seen.add(item.url);
    return true;
  });
}

function formatTag(tag) {
  const labels = {
    all: "Tout",
    brand: "Marque",
    contract: "Contrat",
    copyright: "Droit d'auteur",
    dispute: "Litige",
    employee: "Salarié",
    freelance: "Freelance",
    product: "Produit",
    social: "CNSS"
  };

  return labels[tag] || tag;
}

function renderRightsPreview() {
  if (!rightsPreviewGrid) {
    return;
  }

  const featured = rights.filter((item) => item.featured).slice(0, 3);
  const cards = featured.map(
    (item, index) => `
      <a class="rights-preview-card rights-preview-card-${index + 1}" href="droits.html#${item.id}" style="animation-delay: ${index * 60}ms">
        <div class="rights-preview-photo">
          <img src="${item.image}" alt="${item.imageAlt}" loading="lazy" />
        </div>
        <div class="rights-preview-caption">
          <span>${formatTag(item.tags[0])}</span>
          <strong>${item.title}</strong>
        </div>
      </a>
    `
  );

  rightsPreviewGrid.innerHTML = [
    cards[0] || "",
    `
      <a class="rights-preview-cta-card" href="droits.html">
        <span>VOIR</span>
        <span>TOUS</span>
        <span>LES DROITS</span>
      </a>
    `,
    cards[1] || "",
    cards[2] || ""
  ].join("");
}

function renderSources() {
  if (!sourcesList) {
    return;
  }

  const items = uniqueSources(sourceCatalog);

  sourcesList.innerHTML = items
    .map(
      (item) => `
        <li>
          <strong>${item.title}</strong><br />
          <span class="source-note">${item.note}</span><br />
          <a href="${item.url}" target="_blank" rel="noreferrer">${item.url}</a>
        </li>
      `
    )
    .join("");
}

function initSituationTiles() {
  const toggles = document.querySelectorAll(".path-toggle");

  if (!toggles.length) {
    return;
  }

  const closeCard = (toggle) => {
    const card = toggle.closest(".path-card");
    const detailsId = toggle.getAttribute("aria-controls");
    const details = detailsId ? document.getElementById(detailsId) : null;

    toggle.setAttribute("aria-expanded", "false");
    card?.classList.remove("is-open");
    if (details) {
      details.hidden = true;
    }
  };

  const openCard = (toggle) => {
    const card = toggle.closest(".path-card");
    const detailsId = toggle.getAttribute("aria-controls");
    const details = detailsId ? document.getElementById(detailsId) : null;

    toggle.setAttribute("aria-expanded", "true");
    card?.classList.add("is-open");
    if (details) {
      details.hidden = false;
    }
  };

  toggles.forEach((toggle) => {
    closeCard(toggle);

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";

      toggles.forEach((item) => {
        if (item !== toggle) {
          closeCard(item);
        }
      });

      if (isOpen) {
        closeCard(toggle);
      } else {
        openCard(toggle);
      }
    });
  });
}

function initChecklistRoadmap() {
  const roadmap = document.querySelector("[data-checklist-roadmap]");
  if (!roadmap) {
    return;
  }

  const stops = roadmap.querySelectorAll(".checklist-stop");
  const stepNode = document.getElementById("checklist-stage-step");
  const labelNode = document.getElementById("checklist-stage-label");
  const titleNode = document.getElementById("checklist-stage-title");
  const textNode = document.getElementById("checklist-stage-text");

  if (!stops.length || !stepNode || !labelNode || !titleNode || !textNode) {
    return;
  }

  const activateStop = (target) => {
    stops.forEach((stop) => {
      const isActive = stop === target;
      stop.classList.toggle("is-active", isActive);
      stop.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    stepNode.textContent = target.dataset.step || "";
    labelNode.textContent = target.dataset.label || "";
    titleNode.textContent = target.dataset.title || "";
    textNode.textContent = target.dataset.text || "";
  };

  stops.forEach((stop) => {
    stop.addEventListener("click", () => {
      activateStop(stop);
    });
  });
}

renderRightsPreview();
renderSources();
initSituationTiles();
initChecklistRoadmap();
