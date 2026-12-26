export type SupportedLocale = string;

export interface LocaleMeta {
  code: string;
  abbr: string;
  name: string;
  englishName: string;
  flag: string;
}

export interface TranslationMessages {
  metaTitle: string;
  metaDescription: string;
  githubLinkLabel: string;
  languageSwitchLabel: string;
  heroTitlePrefix: string;
  heroSubtitle: string;
  searchLabel: string;
  searchPlaceholder: string;
  noMatches: string;
  selectedLabel: string;
  clearAll: string;
  emptySelectionHint: string;
  removeTemplateAria: string;
  generateButton: string;
  processingButton: string;
  previewHeading: string;
  copyButton: string;
  copiedButton: string;
  downloadButton: string;
  summaryTechnologiesIncluded: string;
  summarySharedRules: string;
  catalogLoadErrorHtml: string;
  emptySelectionWarning: string;
  clipboardCopyWarning: string;
}

export interface LocaleFile {
  meta: LocaleMeta;
  messages: TranslationMessages;
}
