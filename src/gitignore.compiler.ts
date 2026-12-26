import type {
  CompiledGitignoreResult,
  GitignoreTemplate,
  TechnologyRuleStat,
} from "./types";

export function compileGitignoreFromSelection(
  templates: GitignoreTemplate[],
): CompiledGitignoreResult {
  const seenPatterns = new Set<string>();
  const patternTechnologyOwners = new Map<string, Set<string>>();
  const perTechnology: TechnologyRuleStat[] = [];

  const lines: string[] = [
    "# Generated from local data.json",
    `# Profiles: ${templates.map((item) => item.key).join(", ")}`,
    "",
  ];

  templates.forEach((template) => {
    lines.push(`### ${template.categoryLabel}: ${template.text} ###`);
    const templatePatterns = new Set<string>();

    template.rules.forEach((entry) => {
      const trimmedEntry = String(entry).trim();
      if (!trimmedEntry) {
        return;
      }

      if (trimmedEntry.startsWith("#")) {
        lines.push(entry);
        return;
      }

      templatePatterns.add(trimmedEntry);

      if (seenPatterns.has(trimmedEntry)) {
        return;
      }

      seenPatterns.add(trimmedEntry);
      lines.push(entry);
    });

    templatePatterns.forEach((pattern) => {
      const owners = patternTechnologyOwners.get(pattern) ?? new Set<string>();
      owners.add(template.key);
      patternTechnologyOwners.set(pattern, owners);
    });

    perTechnology.push({
      key: template.key,
      label: template.text,
      categoryLabel: template.categoryLabel,
      ruleCount: templatePatterns.size,
    });

    lines.push("");
  });

  let sharedPatternCount = 0;
  patternTechnologyOwners.forEach((owners) => {
    if (owners.size > 1) {
      sharedPatternCount += 1;
    }
  });

  const content =
    lines
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trimEnd() + "\n";

  return {
    content,
    technologyCount: templates.length,
    sharedPatternCount,
    perTechnology,
  };
}

export function triggerGitignoreDownload(content: string): void {
  const blob = new Blob([content], {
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
