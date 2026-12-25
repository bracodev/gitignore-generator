import "./styles.css";
import type { BannerType, GitignoreTemplate, RawGitignoreData } from "./types";

const DATA_JSON_URL = "./data.json";

const searchInput = document.getElementById(
  "template-search-input",
) as HTMLInputElement;
const suggestionsList = document.getElementById(
  "suggestions-list",
) as HTMLUListElement;
const selectedChipsContainer = document.getElementById(
  "selected-chips-container",
) as HTMLDivElement;
const selectedCountSpan = document.getElementById(
  "selected-count",
) as HTMLSpanElement;
const clearAllButton = document.getElementById(
  "clear-all-button",
) as HTMLButtonElement;
const generateButton = document.getElementById(
  "generate-button",
) as HTMLButtonElement;
const generateSpinner = document.getElementById(
  "generate-spinner",
) as HTMLSpanElement;
const generateButtonText = document.getElementById(
  "generate-button-text",
) as HTMLSpanElement;
const statusBanner = document.getElementById("status-banner") as HTMLDivElement;
const outputSection = document.getElementById("output-section") as HTMLElement;
const gitignoreOutput = document.getElementById(
  "gitignore-output",
) as HTMLElement;
const copyButton = document.getElementById("copy-button") as HTMLButtonElement;
const downloadButton = document.getElementById(
  "download-button",
) as HTMLButtonElement;

let availableTemplates: GitignoreTemplate[] = [];
let selectedTemplates: GitignoreTemplate[] = [];
let filteredSuggestions: GitignoreTemplate[] = [];
let activeSuggestionIndex = -1;
let latestGeneratedContent = "";

async function initializeApplication(): Promise<void> {
  bindEventListeners();
  await loadGitignoreCatalog();
}

function bindEventListeners(): void {
  searchInput.addEventListener("input", handleSearchInput);
  searchInput.addEventListener("keydown", handleSearchKeydown);
  clearAllButton.addEventListener("click", clearAllSelections);
  generateButton.addEventListener("click", handleGenerateClick);
  copyButton.addEventListener("click", handleCopyToClipboard);
  downloadButton.addEventListener("click", handleDownloadFile);

  document.addEventListener("click", (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (!target?.closest(".autocomplete-container")) {
      hideSuggestions();
    }
  });
}

function formatLabel(rawKey: string): string {
  return rawKey
    .replaceAll("_", " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function extractTemplatesFromData(
  rawData: RawGitignoreData,
): GitignoreTemplate[] {
  const templatesByUniqueKey = new Map<string, GitignoreTemplate>();

  Object.entries(rawData || {}).forEach(([categoryKey, categoryEntries]) => {
    if (!categoryEntries || typeof categoryEntries !== "object") {
      return;
    }

    const categoryLabel = formatLabel(categoryKey);

    Object.entries(categoryEntries).forEach(([templateKey, rules]) => {
      if (!Array.isArray(rules)) {
        return;
      }

      const uniqueKey = `${categoryKey}:${templateKey}`;
      const existingEntry = templatesByUniqueKey.get(uniqueKey);

      if (existingEntry) {
        existingEntry.rules = existingEntry.rules.concat(rules);
        return;
      }

      templatesByUniqueKey.set(uniqueKey, {
        key: uniqueKey,
        id: templateKey,
        category: categoryKey,
        categoryLabel,
        text: formatLabel(templateKey),
        rules: rules.slice(),
      });
    });
  });

  return Array.from(templatesByUniqueKey.values());
}

async function loadGitignoreCatalog(): Promise<void> {
  setLoadingState(true);
  hideStatusBanner();

  try {
    const response = await fetch(DATA_JSON_URL);
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }

    const rawData = (await response.json()) as RawGitignoreData;
    availableTemplates = extractTemplatesFromData(rawData);
  } catch {
    showStatusBanner(
      "No se pudo cargar <strong>data.json</strong>. Ejecuta el proyecto desde un servidor HTTP local.",
      "error",
    );
  } finally {
    setLoadingState(false);
  }
}

function handleSearchInput(): void {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    hideSuggestions();
    return;
  }

  filteredSuggestions = availableTemplates
    .filter((template) => {
      const alreadySelected = selectedTemplates.some(
        (item) => item.key === template.key,
      );
      if (alreadySelected) {
        return false;
      }

      return (
        template.text.toLowerCase().includes(query) ||
        template.id.toLowerCase().includes(query) ||
        template.categoryLabel.toLowerCase().includes(query)
      );
    })
    .slice(0, 14);

  activeSuggestionIndex = -1;
  renderSuggestions();
}

function handleSearchKeydown(event: KeyboardEvent): void {
  if (suggestionsList.classList.contains("hidden")) {
    return;
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();
    activeSuggestionIndex = Math.min(
      activeSuggestionIndex + 1,
      filteredSuggestions.length - 1,
    );
    updateActiveSuggestionHighlight();
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    activeSuggestionIndex = Math.max(activeSuggestionIndex - 1, 0);
    updateActiveSuggestionHighlight();
  } else if (event.key === "Enter") {
    event.preventDefault();
    const selectedSuggestion =
      activeSuggestionIndex >= 0
        ? filteredSuggestions[activeSuggestionIndex]
        : filteredSuggestions[0];

    if (selectedSuggestion) {
      selectTemplate(selectedSuggestion);
    }
  } else if (event.key === "Escape") {
    hideSuggestions();
  }
}

function renderSuggestions(): void {
  suggestionsList.innerHTML = "";

  if (filteredSuggestions.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "suggestion-item";
    emptyItem.textContent = "No se encontraron coincidencias.";
    suggestionsList.appendChild(emptyItem);
    suggestionsList.classList.remove("hidden");
    searchInput.setAttribute("aria-expanded", "true");
    return;
  }

  filteredSuggestions.forEach((template, index) => {
    const listItem = document.createElement("li");
    listItem.className = "suggestion-item";
    listItem.setAttribute("role", "option");
    if (index === activeSuggestionIndex) {
      listItem.classList.add("active");
    }

    const nameSpan = document.createElement("span");
    nameSpan.textContent = template.text;

    const categorySpan = document.createElement("span");
    categorySpan.className = "suggestion-id";
    categorySpan.textContent = `${template.categoryLabel} · ${template.id}`;

    listItem.appendChild(nameSpan);
    listItem.appendChild(categorySpan);
    listItem.addEventListener("click", () => selectTemplate(template));
    suggestionsList.appendChild(listItem);
  });

  suggestionsList.classList.remove("hidden");
  searchInput.setAttribute("aria-expanded", "true");
}

function updateActiveSuggestionHighlight(): void {
  const items =
    suggestionsList.querySelectorAll<HTMLLIElement>(".suggestion-item");
  items.forEach((item, index) => {
    item.classList.toggle("active", index === activeSuggestionIndex);
  });
}

function hideSuggestions(): void {
  suggestionsList.classList.add("hidden");
  searchInput.setAttribute("aria-expanded", "false");
  activeSuggestionIndex = -1;
}

function selectTemplate(template: GitignoreTemplate): void {
  const exists = selectedTemplates.some((item) => item.key === template.key);
  if (exists) {
    return;
  }

  selectedTemplates.push(template);
  searchInput.value = "";
  hideSuggestions();
  hideStatusBanner();
  renderSelectedChips();
}

function removeTemplateByKey(templateKey: string): void {
  selectedTemplates = selectedTemplates.filter(
    (item) => item.key !== templateKey,
  );
  renderSelectedChips();
}

function clearAllSelections(): void {
  selectedTemplates = [];
  latestGeneratedContent = "";
  gitignoreOutput.textContent = "";
  outputSection.classList.add("hidden");
  hideStatusBanner();
  renderSelectedChips();
}

function renderSelectedChips(): void {
  selectedChipsContainer.innerHTML = "";
  selectedCountSpan.textContent = String(selectedTemplates.length);

  if (selectedTemplates.length === 0) {
    clearAllButton.classList.add("hidden");
    const hint = document.createElement("span");
    hint.className = "empty-chips-hint";
    hint.textContent = "Aún no has seleccionado ninguna plantilla.";
    selectedChipsContainer.appendChild(hint);
    return;
  }

  clearAllButton.classList.remove("hidden");

  selectedTemplates.forEach((template) => {
    const chip = document.createElement("div");
    chip.className = "chip";

    const label = document.createElement("span");
    label.textContent = `${template.text} (${template.categoryLabel})`;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "chip-remove-btn";
    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", `Eliminar ${template.text}`);
    removeButton.addEventListener("click", () =>
      removeTemplateByKey(template.key),
    );

    chip.appendChild(label);
    chip.appendChild(removeButton);
    selectedChipsContainer.appendChild(chip);
  });
}

function compileGitignoreFromSelection(templates: GitignoreTemplate[]): string {
  const seenPatterns = new Set<string>();
  const lines: string[] = [
    "# Generated from local data.json",
    `# Profiles: ${templates.map((item) => item.key).join(", ")}`,
    "",
  ];

  templates.forEach((template) => {
    lines.push(`### ${template.categoryLabel}: ${template.text} ###`);

    template.rules.forEach((entry) => {
      const trimmedEntry = String(entry).trim();
      if (!trimmedEntry) {
        return;
      }

      if (trimmedEntry.startsWith("#")) {
        lines.push(entry);
        return;
      }

      if (seenPatterns.has(trimmedEntry)) {
        return;
      }

      seenPatterns.add(trimmedEntry);
      lines.push(entry);
    });

    lines.push("");
  });

  return (
    lines
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trimEnd() + "\n"
  );
}

function handleGenerateClick(): void {
  if (selectedTemplates.length === 0) {
    showStatusBanner(
      "Selecciona al menos una plantilla antes de generar el archivo.",
      "warning",
    );
    return;
  }

  setLoadingState(true);
  hideStatusBanner();

  const generatedText = compileGitignoreFromSelection(selectedTemplates);
  latestGeneratedContent = generatedText;
  gitignoreOutput.textContent = generatedText;
  outputSection.classList.remove("hidden");
  outputSection.scrollIntoView({ behavior: "smooth", block: "nearest" });

  setLoadingState(false);
}

function setLoadingState(isLoading: boolean): void {
  generateButton.disabled = isLoading;
  generateSpinner.classList.toggle("hidden", !isLoading);
  generateButtonText.textContent = isLoading
    ? "Procesando..."
    : "Generar .gitignore";
}

async function handleCopyToClipboard(): Promise<void> {
  if (!latestGeneratedContent) {
    return;
  }

  try {
    await navigator.clipboard.writeText(latestGeneratedContent);
    const originalLabel = copyButton.textContent ?? "Copiar al portapapeles";
    copyButton.textContent = "¡Copiado!";
    copyButton.disabled = true;
    setTimeout(() => {
      copyButton.textContent = originalLabel;
      copyButton.disabled = false;
    }, 1800);
  } catch {
    showStatusBanner(
      "No se pudo copiar automáticamente al portapapeles. Selecciona el texto manualmente.",
      "warning",
    );
  }
}

function handleDownloadFile(): void {
  if (!latestGeneratedContent) {
    return;
  }

  const blob = new Blob([latestGeneratedContent], {
    type: "text/plain;charset=utf-8",
  });
  const objectUrl = URL.createObjectURL(blob);
  const temporaryLink = document.createElement("a");
  temporaryLink.href = objectUrl;
  temporaryLink.download = ".gitignore";
  document.body.appendChild(temporaryLink);
  temporaryLink.click();
  document.body.removeChild(temporaryLink);
  URL.revokeObjectURL(objectUrl);
}

function showStatusBanner(messageHtml: string, type: BannerType): void {
  statusBanner.innerHTML = messageHtml;
  statusBanner.className = `status-banner ${type}`;
}

function hideStatusBanner(): void {
  statusBanner.classList.add("hidden");
  statusBanner.innerHTML = "";
}

document.addEventListener("DOMContentLoaded", initializeApplication);
