const sourceCatalog = window.DROITO_SOURCES || [];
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

renderSources();
