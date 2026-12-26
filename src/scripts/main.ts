import "../styles/styles.css";
import {
  fetchGitignoreCatalog,
  filterTemplateSuggestions
} from "./catalog.service";
import {
  hideStatusBannerView,
  hideSuggestionsList,
  queryDomElements,
  renderGenerationLegendView,
  renderSelectedChipsView,
  renderSuggestionsList,
  resetOutputView,
  setGeneratorLoadingView,
  showStatusBannerView,
  updateSuggestionHighlight
} from "./dom.view";
import {
  compileGitignoreFromSelection,
  triggerGitignoreDownload
} from "./gitignore.compiler";
import {
  getActiveLocale,
  getAvailableLocales,
  setActiveLocale,
  translate
} from "./i18n/i18n.service";
import type { SupportedLocale } from "./i18n/messages";
import type {
  BannerType,
  CompiledGitignoreResult,
  GitignoreTemplate
} from "./types";

const dom = queryDomElements();

let availableTemplates: GitignoreTemplate[] = [];
let selectedTemplates: GitignoreTemplate[] = [];
let filteredSuggestions: GitignoreTemplate[] = [];
let activeSuggestionIndex = -1;
let latestGeneratedContent = "";
let latestCompiledResult: CompiledGitignoreResult | null = null;
let activeBannerState: {
  key: "catalogLoadErrorHtml" | "emptySelectionWarning" | "clipboardCopyWarning";
  type: BannerType;
} | null = null;
let isCatalogLoading = false;

async function initializeApplication(): Promise<void> {
  renderLanguageSwitcher();
  setActiveLocale(getActiveLocale());
  bindEventListeners();
  renderSelectedChipsView(dom, selectedTemplates, removeTemplateByKey);
  await loadCatalog();
}

function renderLanguageSwitcher(): void {
  const container = document.getElementById("language-switcher");
  if (!container) {
    return;
  }

  container.innerHTML = "";
  const locales = getAvailableLocales();

  locales.forEach((localeMeta, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.localeOption = localeMeta.code;
    button.setAttribute("aria-pressed", String(localeMeta.code === getActiveLocale()));
    button.title = `${localeMeta.name} — ${localeMeta.englishName}`;
    button.className = "inline-flex cursor-pointer items-center gap-1 transition hover:text-[#fafafa]";

    const flagSpan = document.createElement("span");
    flagSpan.setAttribute("aria-hidden", "true");
    flagSpan.textContent = localeMeta.flag;

    const abbrSpan = document.createElement("span");
    abbrSpan.textContent = localeMeta.abbr;

    button.append(flagSpan, abbrSpan);
    button.addEventListener("click", () => handleLocaleChange(localeMeta.code));
    container.appendChild(button);

    if (index < locales.length - 1) {
      const divider = document.createElement("span");
      divider.className = "text-[#27272a]";
      divider.setAttribute("aria-hidden", "true");
      divider.textContent = "|";
      container.appendChild(divider);
    }
  });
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

function handleLocaleChange(nextLocale: SupportedLocale): void {
  setActiveLocale(nextLocale);
  setGeneratorLoadingView(dom, isCatalogLoading);
  renderSelectedChipsView(dom, selectedTemplates, removeTemplateByKey);

  if (!dom.suggestionsList.classList.contains("hidden")) {
    renderSuggestionsList(
      dom,
      filteredSuggestions,
      activeSuggestionIndex,
      selectTemplate
    );
  }

  if (latestCompiledResult) {
    renderGenerationLegendView(dom, latestCompiledResult);
  }

  if (activeBannerState) {
    showStatusBannerView(dom, translate(activeBannerState.key), activeBannerState.type);
  }
}

function showLocalizedBanner(
  key: "catalogLoadErrorHtml" | "emptySelectionWarning" | "clipboardCopyWarning",
  type: BannerType
): void {
  activeBannerState = { key, type };
  showStatusBannerView(dom, translate(key), type);
}

function clearLocalizedBanner(): void {
  activeBannerState = null;
  hideStatusBannerView(dom);
}

async function loadCatalog(): Promise<void> {
  isCatalogLoading = true;
  setGeneratorLoadingView(dom, true);
  clearLocalizedBanner();

  try {
    availableTemplates = await fetchGitignoreCatalog();
  } catch {
    showLocalizedBanner("catalogLoadErrorHtml", "error");
  } finally {
    isCatalogLoading = false;
    setGeneratorLoadingView(dom, false);
  }
}

function handleSearchInput(): void {
  filteredSuggestions = filterTemplateSuggestions(
    availableTemplates,
    selectedTemplates,
    dom.searchInput.value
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
    selectTemplate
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
      filteredSuggestions.length - 1
    );
    updateSuggestionHighlight(dom, activeSuggestionIndex);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    activeSuggestionIndex = Math.max(activeSuggestionIndex - 1, 0);
    updateSuggestionHighlight(dom, activeSuggestionIndex);
  } else if (event.key === "Enter") {
    event.preventDefault();
    const selectedSuggestion = activeSuggestionIndex >= 0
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
  const alreadySelected = selectedTemplates.some((item) => item.key === template.key);
  if (alreadySelected) {
    return;
  }

  selectedTemplates.push(template);
  dom.searchInput.value = "";
  closeSuggestions();
  clearLocalizedBanner();
  renderSelectedChipsView(dom, selectedTemplates, removeTemplateByKey);
}

function removeTemplateByKey(templateKey: string): void {
  selectedTemplates = selectedTemplates.filter((item) => item.key !== templateKey);
  renderSelectedChipsView(dom, selectedTemplates, removeTemplateByKey);
}

function clearAllSelections(): void {
  selectedTemplates = [];
  latestGeneratedContent = "";
  latestCompiledResult = null;
  resetOutputView(dom);
  clearLocalizedBanner();
  renderSelectedChipsView(dom, selectedTemplates, removeTemplateByKey);
}

function handleGenerateClick(): void {
  if (selectedTemplates.length === 0) {
    showLocalizedBanner("emptySelectionWarning", "warning");
    return;
  }

  setGeneratorLoadingView(dom, true);
  clearLocalizedBanner();

  const compiledResult = compileGitignoreFromSelection(selectedTemplates);
  latestCompiledResult = compiledResult;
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
    dom.copyButton.textContent = translate("copiedButton");
    dom.copyButton.disabled = true;
    setTimeout(() => {
      dom.copyButton.textContent = translate("copyButton");
      dom.copyButton.disabled = false;
    }, 1800);
  } catch {
    showLocalizedBanner("clipboardCopyWarning", "warning");
  }
}

function handleDownloadFile(): void {
  if (!latestGeneratedContent) {
    return;
  }

  triggerGitignoreDownload(latestGeneratedContent);
}

document.addEventListener("DOMContentLoaded", initializeApplication);
