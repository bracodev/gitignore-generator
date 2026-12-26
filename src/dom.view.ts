import type {
  BannerType,
  CompiledGitignoreResult,
  GitignoreTemplate,
} from "./types";

export interface DomElements {
  searchInput: HTMLInputElement;
  suggestionsList: HTMLUListElement;
  selectedChipsContainer: HTMLDivElement;
  selectedCountSpan: HTMLSpanElement;
  clearAllButton: HTMLButtonElement;
  generateButton: HTMLButtonElement;
  generateSpinner: HTMLSpanElement;
  generateButtonText: HTMLSpanElement;
  statusBanner: HTMLDivElement;
  outputSection: HTMLElement;
  generationSummary: HTMLDivElement;
  gitignoreOutput: HTMLElement;
  copyButton: HTMLButtonElement;
  downloadButton: HTMLButtonElement;
}

export function queryDomElements(): DomElements {
  return {
    searchInput: document.getElementById(
      "template-search-input",
    ) as HTMLInputElement,
    suggestionsList: document.getElementById(
      "suggestions-list",
    ) as HTMLUListElement,
    selectedChipsContainer: document.getElementById(
      "selected-chips-container",
    ) as HTMLDivElement,
    selectedCountSpan: document.getElementById(
      "selected-count",
    ) as HTMLSpanElement,
    clearAllButton: document.getElementById(
      "clear-all-button",
    ) as HTMLButtonElement,
    generateButton: document.getElementById(
      "generate-button",
    ) as HTMLButtonElement,
    generateSpinner: document.getElementById(
      "generate-spinner",
    ) as HTMLSpanElement,
    generateButtonText: document.getElementById(
      "generate-button-text",
    ) as HTMLSpanElement,
    statusBanner: document.getElementById("status-banner") as HTMLDivElement,
    outputSection: document.getElementById("output-section") as HTMLElement,
    generationSummary: document.getElementById(
      "generation-summary",
    ) as HTMLDivElement,
    gitignoreOutput: document.getElementById("gitignore-output") as HTMLElement,
    copyButton: document.getElementById("copy-button") as HTMLButtonElement,
    downloadButton: document.getElementById(
      "download-button",
    ) as HTMLButtonElement,
  };
}

export function renderSuggestionsList(
  dom: DomElements,
  suggestions: GitignoreTemplate[],
  activeIndex: number,
  onSelect: (template: GitignoreTemplate) => void,
): void {
  dom.suggestionsList.innerHTML = "";

  if (suggestions.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "suggestion-item";
    emptyItem.textContent = "No se encontraron coincidencias.";
    dom.suggestionsList.appendChild(emptyItem);
    dom.suggestionsList.classList.remove("hidden");
    dom.searchInput.setAttribute("aria-expanded", "true");
    return;
  }

  suggestions.forEach((template, index) => {
    const listItem = document.createElement("li");
    listItem.className = "suggestion-item";
    listItem.setAttribute("role", "option");
    if (index === activeIndex) {
      listItem.classList.add("active");
    }

    const nameSpan = document.createElement("span");
    nameSpan.textContent = template.text;

    const categorySpan = document.createElement("span");
    categorySpan.className = "suggestion-id";
    categorySpan.textContent = `${template.categoryLabel} · ${template.id}`;

    listItem.appendChild(nameSpan);
    listItem.appendChild(categorySpan);
    listItem.addEventListener("click", () => onSelect(template));
    dom.suggestionsList.appendChild(listItem);
  });

  dom.suggestionsList.classList.remove("hidden");
  dom.searchInput.setAttribute("aria-expanded", "true");
}

export function updateSuggestionHighlight(
  dom: DomElements,
  activeIndex: number,
): void {
  const items =
    dom.suggestionsList.querySelectorAll<HTMLLIElement>(".suggestion-item");
  items.forEach((item, index) => {
    item.classList.toggle("active", index === activeIndex);
  });
}

export function hideSuggestionsList(dom: DomElements): void {
  dom.suggestionsList.classList.add("hidden");
  dom.searchInput.setAttribute("aria-expanded", "false");
}

export function renderSelectedChipsView(
  dom: DomElements,
  selectedTemplates: GitignoreTemplate[],
  onRemove: (templateKey: string) => void,
): void {
  dom.selectedChipsContainer.innerHTML = "";
  dom.selectedCountSpan.textContent = String(selectedTemplates.length);

  if (selectedTemplates.length === 0) {
    dom.clearAllButton.classList.add("hidden");
    const hint = document.createElement("span");
    hint.className = "empty-chips-hint";
    hint.textContent = "Aún no has seleccionado ninguna plantilla.";
    dom.selectedChipsContainer.appendChild(hint);
    return;
  }

  dom.clearAllButton.classList.remove("hidden");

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
    removeButton.addEventListener("click", () => onRemove(template.key));

    chip.appendChild(label);
    chip.appendChild(removeButton);
    dom.selectedChipsContainer.appendChild(chip);
  });
}

export function renderGenerationLegendView(
  dom: DomElements,
  result: CompiledGitignoreResult,
): void {
  dom.generationSummary.innerHTML = "";

  const metricsRow = document.createElement("div");
  metricsRow.className = "summary-metrics";

  const technologiesCard = document.createElement("div");
  technologiesCard.className = "summary-stat";
  const technologiesLabel = document.createElement("span");
  technologiesLabel.textContent = "Tecnologías incluidas";
  const technologiesValue = document.createElement("strong");
  technologiesValue.textContent = String(result.technologyCount);
  technologiesCard.append(technologiesLabel, technologiesValue);

  const sharedCard = document.createElement("div");
  sharedCard.className = "summary-stat summary-stat--shared";
  const sharedLabel = document.createElement("span");
  sharedLabel.textContent = "Reglas compartidas";
  const sharedValue = document.createElement("strong");
  sharedValue.textContent = String(result.sharedPatternCount);
  sharedCard.append(sharedLabel, sharedValue);

  metricsRow.append(technologiesCard, sharedCard);

  const breakdownRow = document.createElement("div");
  breakdownRow.className = "summary-breakdown";

  result.perTechnology.forEach((item) => {
    const pill = document.createElement("span");
    pill.className = "summary-pill";

    const nameSpan = document.createElement("span");
    nameSpan.textContent = item.label;

    const countSpan = document.createElement("span");
    countSpan.className = "summary-pill__count";
    countSpan.textContent = String(item.ruleCount);

    pill.append(nameSpan, countSpan);
    breakdownRow.appendChild(pill);
  });

  dom.generationSummary.append(metricsRow, breakdownRow);
  dom.generationSummary.classList.remove("hidden");
}

export function setGeneratorLoadingView(
  dom: DomElements,
  isLoading: boolean,
): void {
  dom.generateButton.disabled = isLoading;
  dom.generateSpinner.classList.toggle("hidden", !isLoading);
  dom.generateButtonText.textContent = isLoading
    ? "Procesando..."
    : "Generar .gitignore";
}

export function showStatusBannerView(
  dom: DomElements,
  messageHtml: string,
  type: BannerType,
): void {
  dom.statusBanner.innerHTML = messageHtml;
  dom.statusBanner.className = `status-banner ${type}`;
}

export function hideStatusBannerView(dom: DomElements): void {
  dom.statusBanner.classList.add("hidden");
  dom.statusBanner.innerHTML = "";
}

export function resetOutputView(dom: DomElements): void {
  dom.gitignoreOutput.textContent = "";
  dom.generationSummary.innerHTML = "";
  dom.generationSummary.classList.add("hidden");
  dom.outputSection.classList.add("hidden");
}
