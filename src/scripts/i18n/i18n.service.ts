import type {
  LocaleFile,
  LocaleMeta,
  SupportedLocale,
  TranslationMessages
} from "./messages";

interface ImportedLocaleModule {
  default: LocaleFile;
}

const STORAGE_KEY = "bdev_gitignore_locale";
const DEFAULT_LOCALE_CODE = "es";

const localeModules = import.meta.glob<ImportedLocaleModule>("../../locales/*.json", {
  eager: true
});

const localeRegistry = buildLocaleRegistry(localeModules);
let activeLocale: SupportedLocale = detectInitialLocale();

function buildLocaleRegistry(
  modules: Record<string, ImportedLocaleModule>
): Map<string, LocaleFile> {
  const registry = new Map<string, LocaleFile>();

  Object.values(modules).forEach((moduleEntry) => {
    const localeData = moduleEntry.default;
    if (localeData && localeData.meta && localeData.meta.code && localeData.messages) {
      registry.set(localeData.meta.code.toLowerCase(), localeData);
    }
  });

  return registry;
}

function getFallbackLocaleCode(): string {
  if (localeRegistry.has(DEFAULT_LOCALE_CODE)) {
    return DEFAULT_LOCALE_CODE;
  }

  const firstKey = localeRegistry.keys().next().value;
  return firstKey ?? DEFAULT_LOCALE_CODE;
}

function detectInitialLocale(): SupportedLocale {
  try {
    const savedLocale = window.localStorage.getItem(STORAGE_KEY)?.toLowerCase();
    if (savedLocale && localeRegistry.has(savedLocale)) {
      return savedLocale;
    }
  } catch {
  }

  const browserLanguage = window.navigator.language.toLowerCase();
  const baseLanguage = browserLanguage.split("-")[0];

  if (localeRegistry.has(browserLanguage)) {
    return browserLanguage;
  }

  if (localeRegistry.has(baseLanguage)) {
    return baseLanguage;
  }

  return getFallbackLocaleCode();
}

export function getAvailableLocales(): LocaleMeta[] {
  return Array.from(localeRegistry.values())
    .map((entry) => entry.meta)
    .sort((first, second) => first.code.localeCompare(second.code));
}

export function getActiveLocale(): SupportedLocale {
  return activeLocale;
}

export function setActiveLocale(nextLocale: SupportedLocale): void {
  const normalizedLocale = nextLocale.toLowerCase();
  if (!localeRegistry.has(normalizedLocale)) {
    return;
  }

  activeLocale = normalizedLocale;
  document.documentElement.lang = normalizedLocale;

  try {
    window.localStorage.setItem(STORAGE_KEY, normalizedLocale);
  } catch {
  }

  applyTranslations();
  updateLanguageSwitcherButtons();
}

export function translate(
  key: keyof TranslationMessages,
  parameters?: Record<string, string | number>
): string {
  const currentEntry = localeRegistry.get(activeLocale);
  const fallbackEntry = localeRegistry.get(getFallbackLocaleCode());
  let templateText = currentEntry?.messages[key] ?? fallbackEntry?.messages[key] ?? key;

  if (!parameters) {
    return templateText;
  }

  Object.entries(parameters).forEach(([placeholder, value]) => {
    templateText = templateText.replaceAll(`{${placeholder}}`, String(value));
  });

  return templateText;
}

export function applyTranslations(): void {
  document.title = translate("metaTitle");

  const descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (descriptionMeta) {
    descriptionMeta.content = translate("metaDescription");
  }

  const textElements = document.querySelectorAll<HTMLElement>("[data-i18n]");
  textElements.forEach((element) => {
    const key = element.dataset.i18n as keyof TranslationMessages | undefined;
    if (key) {
      element.textContent = translate(key);
    }
  });

  const placeholderElements = document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[data-i18n-placeholder]");
  placeholderElements.forEach((element) => {
    const key = element.dataset.i18nPlaceholder as keyof TranslationMessages | undefined;
    if (key) {
      element.placeholder = translate(key);
    }
  });

  const ariaLabelElements = document.querySelectorAll<HTMLElement>("[data-i18n-aria-label]");
  ariaLabelElements.forEach((element) => {
    const key = element.dataset.i18nAriaLabel as keyof TranslationMessages | undefined;
    if (key) {
      const translatedLabel = translate(key);
      element.setAttribute("aria-label", translatedLabel);
      if (element.hasAttribute("title")) {
        element.setAttribute("title", translatedLabel);
      }
    }
  });
}

export function updateLanguageSwitcherButtons(): void {
  const localeButtons = document.querySelectorAll<HTMLButtonElement>("[data-locale-option]");
  localeButtons.forEach((button) => {
    const isSelected = button.dataset.localeOption === activeLocale;
    button.setAttribute("aria-pressed", String(isSelected));
    button.classList.toggle("text-[#22d3ee]", isSelected);
    button.classList.toggle("text-[#a1a1aa]", !isSelected);
  });
}
