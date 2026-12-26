import type { GitignoreTemplate, RawGitignoreData } from "./types";

const DEFAULT_CATALOG_URL = "./data.json";

export function formatCatalogLabel(rawKey: string): string {
  return rawKey
    .replaceAll("_", " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function extractTemplatesFromData(
  rawData: RawGitignoreData,
): GitignoreTemplate[] {
  const templatesByUniqueKey = new Map<string, GitignoreTemplate>();

  Object.entries(rawData || {}).forEach(([categoryKey, categoryEntries]) => {
    if (!categoryEntries || typeof categoryEntries !== "object") {
      return;
    }

    const categoryLabel = formatCatalogLabel(categoryKey);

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
        text: formatCatalogLabel(templateKey),
        rules: rules.slice(),
      });
    });
  });

  return Array.from(templatesByUniqueKey.values());
}

export async function fetchGitignoreCatalog(
  catalogUrl: string = DEFAULT_CATALOG_URL,
): Promise<GitignoreTemplate[]> {
  const response = await fetch(catalogUrl);
  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}`);
  }

  const rawData = (await response.json()) as RawGitignoreData;
  return extractTemplatesFromData(rawData);
}

export function filterTemplateSuggestions(
  templates: GitignoreTemplate[],
  selectedTemplates: GitignoreTemplate[],
  rawQuery: string,
  limit: number = 14,
): GitignoreTemplate[] {
  const normalizedQuery = rawQuery.trim().toLowerCase();
  if (!normalizedQuery) {
    return [];
  }

  const selectedKeys = new Set(selectedTemplates.map((item) => item.key));

  return templates
    .filter((template) => {
      if (selectedKeys.has(template.key)) {
        return false;
      }

      return (
        template.text.toLowerCase().includes(normalizedQuery) ||
        template.id.toLowerCase().includes(normalizedQuery) ||
        template.categoryLabel.toLowerCase().includes(normalizedQuery)
      );
    })
    .slice(0, limit);
}
