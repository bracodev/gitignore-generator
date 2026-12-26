import "../styles/styles.css";
import {
  fetchGitignoreCatalog,
  filterTemplateSuggestions,
} from "./catalog.service";
import {
  hideSuggestionsList,
  hideStatusBannerView,
  queryDomElements,
  renderGenerationLegendView,
  renderSelectedChipsView,
  renderSuggestionsList,
  resetOutputView,
  setGeneratorLoadingView,
  showStatusBannerView,
  updateSuggestionHighlight,
} from "./dom.view";
import {
  compileGitignoreFromSelection,
  triggerGitignoreDownload,
} from "./gitignore.compiler";
import type { GitignoreTemplate } from "./types";

const dom = queryDomElements();

let availableTemplates: GitignoreTemplate[] = [];
let selectedTemplates: GitignoreTemplate[] = [];
let filteredSuggestions: GitignoreTemplate[] = [];
let activeSuggestionIndex = -1;
let latestGeneratedContent = "";

async function initializeApplication(): Promise<void> {
  bindEventListeners();
  await loadCatalog();
}

function bindEventListeners(): void {
  dom.searchInput.addEventListener("input", handleSearchInput);
  dom.searchInput.addEventListener("keydown", handleSearchKeydown);
  dom.clearAllButton.addEventListener("click", clearAllSelections);
  dom.generateButton.addEventListener("click", handleGenerateClick);
  dom.copyButton.addEventListener("click", handleCopyToClipboard);
  dom.downloadButton.addEventListener("click", handleDownloadFile);

  document.addEventListener("click", (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (!target?.closest(".autocomplete-container")) {
      closeSuggestions();
    }
  });
}

async function loadCatalog(): Promise<void> {
  setGeneratorLoadingView(dom, true);
  hideStatusBannerView(dom);

  try {
    availableTemplates = await fetchGitignoreCatalog();
  } catch {
    showStatusBannerView(
      dom,
      "No se pudo cargar <strong>data.json</strong>. Ejecuta el proyecto desde un servidor HTTP local.",
      "error",
    );
  } finally {
    setGeneratorLoadingView(dom, false);
  }
}

function handleSearchInput(): void {
  filteredSuggestions = filterTemplateSuggestions(
    availableTemplates,
    selectedTemplates,
    dom.searchInput.value,
  );

  if (!dom.searchInput.value.trim()) {
    closeSuggestions();
    return;
  }

  activeSuggestionIndex = -1;
  renderSuggestionsList(
    dom,
    filteredSuggestions,
    activeSuggestionIndex,
    selectTemplate,
  );
}

function handleSearchKeydown(event: KeyboardEvent): void {
  if (dom.suggestionsList.classList.contains("hidden")) {
    return;
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();
    activeSuggestionIndex = Math.min(
      activeSuggestionIndex + 1,
      filteredSuggestions.length - 1,
    );
    updateSuggestionHighlight(dom, activeSuggestionIndex);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    activeSuggestionIndex = Math.max(activeSuggestionIndex - 1, 0);
    updateSuggestionHighlight(dom, activeSuggestionIndex);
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
    closeSuggestions();
  }
}

function closeSuggestions(): void {
  activeSuggestionIndex = -1;
  hideSuggestionsList(dom);
}

function selectTemplate(template: GitignoreTemplate): void {
  const alreadySelected = selectedTemplates.some(
    (item) => item.key === template.key,
  );
  if (alreadySelected) {
    return;
  }

  selectedTemplates.push(template);
  dom.searchInput.value = "";
  closeSuggestions();
  hideStatusBannerView(dom);
  renderSelectedChipsView(dom, selectedTemplates, removeTemplateByKey);
}

function removeTemplateByKey(templateKey: string): void {
  selectedTemplates = selectedTemplates.filter(
    (item) => item.key !== templateKey,
  );
  renderSelectedChipsView(dom, selectedTemplates, removeTemplateByKey);
}

function clearAllSelections(): void {
  selectedTemplates = [];
  latestGeneratedContent = "";
  resetOutputView(dom);
  hideStatusBannerView(dom);
  renderSelectedChipsView(dom, selectedTemplates, removeTemplateByKey);
}

function handleGenerateClick(): void {
  if (selectedTemplates.length === 0) {
     showStatusBannerView(
      dom,
      "Selecciona al menos una plantilla antes de generar el archivo.",
      "warning",
    );
    return;
  }

  setGeneratorLoadingView(dom, true);
  hideStatusBannerView(dom);

  const compiledResult = compileGitignoreFromSelection(selectedTemplates);
  latestGeneratedContent = compiledResult.content;
  dom.gitignoreOutput.textContent = compiledResult.content;
  renderGenerationLegendView(dom, compiledResult);
  dom.outputSection.classList.remove("hidden");
  dom.outputSection.scrollIntoView({ behavior: "smooth", block: "nearest" });

  setGeneratorLoadingView(dom, false);
}

async function handleCopyToClipboard(): Promise<void> {
  if (!latestGeneratedContent) {
    return;
  }

  try {
    await navigator.clipboard.writeText(latestGeneratedContent);
    const originalLabel =
      dom.copyButton.textContent ?? "Copiar al portapapeles";
    dom.copyButton.textContent = "¡Copiado!";
    dom.copyButton.disabled = true;
    setTimeout(() => {
      dom.copyButton.textContent = originalLabel;
      dom.copyButton.disabled = false;
    }, 1800);
  } catch {
    showStatusBannerView(
      dom,
      "No se pudo copiar automáticamente al portapapeles. Selecciona el texto manualmente.",
      "warning",
    );
  }
}

function handleDownloadFile(): void {
  if (!latestGeneratedContent) {
    return;
  }

  triggerGitignoreDownload(latestGeneratedContent);
}

document.addEventListener("DOMContentLoaded", initializeApplication);
