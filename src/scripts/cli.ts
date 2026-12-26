import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  compileGitignoreFromSelection,
  extractTemplatesFromData,
  formatCatalogLabel,
} from "./gitignore.compiler";
import type {
  CompiledGitignoreResult,
  GitignoreTemplate,
  RawGitignoreData,
} from "./types";

interface ParsedCliArguments {
  command: string;
  selectionInput: string;
  outputPath: string;
  includeStats: boolean;
  forceStdout: boolean;
  showHelp: boolean;
}


const REPOSITORY_URL = "https://github.com/bracodev/gitignore-generator";

function printMoreInfoFooter(): void {
  console.log(`\nFor more information: ${REPOSITORY_URL}`);
}

const DEFAULT_OUTPUT_FILE = ".gitignore";

const HELP_MESSAGE = [
  "Usage:",
  "  gitignore-gen list",
  "  gitignore-gen generate <tool1,tool2,...> [--stats]",
  "  gitignore-gen write <tool1,tool2,...> [-o <file>] [--stdout] [--stats]",
  "",
  "Commands:",
  "  list                 List all available templates (tool, language, framework).",
  "  generate             Print the compiled .gitignore to stdout without writing to disk.",
  "  write                Write the compiled .gitignore to disk and show the resulting summary.",
  "",
  "Options:",
  "  -o, --output <file>  Target output file path (default: .gitignore).",
  "  --stats              Include the formatted summary report.",
  "  --stdout             Print the compiled .gitignore to stdout instead of only writing.",
  "  -h, --help           Show this help message.",
].join("\n");

function parseCliArguments(rawArguments: string[]): ParsedCliArguments {
  const positionalArguments: string[] = [];
  let outputPath = DEFAULT_OUTPUT_FILE;
  let includeStats = false;
  let forceStdout = false;
  let showHelp = false;

  for (let index = 0; index < rawArguments.length; index += 1) {
    const token = rawArguments[index];

    if (token === "-h" || token === "--help") {
      showHelp = true;
      continue;
    }

    if (token === "--stats") {
      includeStats = true;
      continue;
    }

    if (token === "--stdout") {
      forceStdout = true;
      continue;
    }

    if (token === "-o" || token === "--output") {
      const nextValue = rawArguments[index + 1];
      if (!nextValue || nextValue.startsWith("-")) {
        throw new Error("Missing file path after -o / --output option.");
      }
      outputPath = nextValue;
      index += 1;
      continue;
    }

    if (token.startsWith("--output=")) {
      const inlineValue = token.slice("--output=".length).trim();
      if (!inlineValue) {
        throw new Error("Missing file path in --output=<file> option.");
      }
      outputPath = inlineValue;
      continue;
    }

    if (token.startsWith("-")) {
      throw new Error(`Unknown option: ${token}`);
    }

    positionalArguments.push(token);
  }

  return {
    command: positionalArguments[0] || "",
    selectionInput: positionalArguments[1] || "",
    outputPath,
    includeStats,
    forceStdout,
    showHelp,
  };
}

function loadCatalogTemplates(): GitignoreTemplate[] {
  const currentDirectory = dirname(fileURLToPath(import.meta.url));
  const catalogPath = resolve(currentDirectory, "../public/data.json");
  const rawContent = readFileSync(catalogPath, "utf8");
  const parsedCatalog = JSON.parse(rawContent) as RawGitignoreData;
  return extractTemplatesFromData(parsedCatalog);
}

function buildQualifiedTemplateKey(template: GitignoreTemplate): string {
  return `${template.category}:${template.id}`;
}

function buildListDisplayKeys(allTemplates: GitignoreTemplate[]): string[] {
  const idOccurrences = new Map<string, number>();

  for (const template of allTemplates) {
    const normalizedId = template.id.toLowerCase();
    idOccurrences.set(normalizedId, (idOccurrences.get(normalizedId) || 0) + 1);
  }

  return allTemplates
    .map((template) => {
      const normalizedId = template.id.toLowerCase();
      if ((idOccurrences.get(normalizedId) || 0) > 1) {
        return buildQualifiedTemplateKey(template);
      }
      return template.id;
    })
    .sort((firstKey, secondKey) => firstKey.localeCompare(secondKey));
}

function resolveSelectedTemplates(
  selectionInput: string,
  allTemplates: GitignoreTemplate[],
): GitignoreTemplate[] {
  const requestedNames = selectionInput
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);

  if (requestedNames.length === 0) {
    throw new Error(
      "Please provide at least one tool, language, or framework (e.g. node,vscode,laravel).",
    );
  }

  const qualifiedMap = new Map<string, GitignoreTemplate>();
  const shortNameMap = new Map<string, GitignoreTemplate[]>();

  for (const template of allTemplates) {
    const qualifiedKey = buildQualifiedTemplateKey(template).toLowerCase();
    qualifiedMap.set(qualifiedKey, template);

    const shortKey = template.id.toLowerCase();
    const existingGroup = shortNameMap.get(shortKey) || [];
    existingGroup.push(template);
    shortNameMap.set(shortKey, existingGroup);
  }

  const selectedTemplates: GitignoreTemplate[] = [];
  const seenQualifiedKeys = new Set<string>();
  const missingNames: string[] = [];
  const ambiguousErrors: string[] = [];

  for (const rawName of requestedNames) {
    const normalizedName = rawName.toLowerCase();

    if (normalizedName.includes(":")) {
      const matchedQualified = qualifiedMap.get(normalizedName);
      if (!matchedQualified) {
        missingNames.push(rawName);
        continue;
      }

      const canonicalKey =
        buildQualifiedTemplateKey(matchedQualified).toLowerCase();
      if (!seenQualifiedKeys.has(canonicalKey)) {
        seenQualifiedKeys.add(canonicalKey);
        selectedTemplates.push(matchedQualified);
      }
      continue;
    }

    const candidates = shortNameMap.get(normalizedName);
    if (!candidates || candidates.length === 0) {
      missingNames.push(rawName);
      continue;
    }

    if (candidates.length > 1) {
      const options = candidates
        .map((item) => buildQualifiedTemplateKey(item))
        .join(", ");
      ambiguousErrors.push(
        `"${rawName}" matches multiple templates (${options}).`,
      );
      continue;
    }

    const matchedTemplate = candidates[0];
    const canonicalKey =
      buildQualifiedTemplateKey(matchedTemplate).toLowerCase();
    if (!seenQualifiedKeys.has(canonicalKey)) {
      seenQualifiedKeys.add(canonicalKey);
      selectedTemplates.push(matchedTemplate);
    }
  }

  if (ambiguousErrors.length > 0) {
    throw new Error(`Ambiguous template name(s): ${ambiguousErrors.join(" ")}`);
  }

  if (missingNames.length > 0) {
    throw new Error(
      `Unknown template(s): ${missingNames.join(", ")}. Run "gitignore-gen list" to inspect valid names.`,
    );
  }

  return selectedTemplates;
}

function formatSummaryReport(
  compiledResult: CompiledGitignoreResult,
  headingText: string,
): string {
  const lines: string[] = [
    headingText,
    `📦 Technologies (${compiledResult.technologyCount}):`,
  ];

  for (const technologyEntry of compiledResult.perTechnology) {
    const entryRecord = technologyEntry as unknown as {
      label?: string;
      name?: string;
      id?: string;
      count?: number;
      patternCount?: number;
      rulesCount?: number;
    };
    const technologyName =
      entryRecord.label || entryRecord.name || entryRecord.id || "Unknown";
    const ruleCount =
      entryRecord.patternCount ??
      entryRecord.rulesCount ??
      entryRecord.count ??
      0;
    lines.push(`   • ${technologyName}: ${ruleCount} file type rules`);
  }

  lines.push(`🔁 Shared file type rules: ${compiledResult.sharedPatternCount}`);
  return lines.join("\n");
}

function buildCommentedGitignoreOutput(
  selectedTemplates: GitignoreTemplate[],
  compiledResult: CompiledGitignoreResult,
): string {
  const existingLines = compiledResult.content.split(/\r?\n/);
  const hasCommentedHeaders = existingLines.some((line) =>
    line.trim().startsWith("# "),
  );

  if (hasCommentedHeaders) {
    return compiledResult.content;
  }

  const sections: string[] = [];
  const patternOwners = new Map<string, string[]>();

  for (const template of selectedTemplates) {
    const templateRecord = template as unknown as {
      patterns?: string[];
      rules?: string[];
      label?: string;
    };
    const rawPatterns = templateRecord.patterns || templateRecord.rules || [];
    const label = templateRecord.label || formatCatalogLabel(template.id);

    for (const rawPattern of rawPatterns) {
      const normalizedPattern = rawPattern.trim();
      if (!normalizedPattern || normalizedPattern.startsWith("#")) {
        continue;
      }
      const owners = patternOwners.get(normalizedPattern) || [];
      if (!owners.includes(label)) {
        owners.push(label);
      }
      patternOwners.set(normalizedPattern, owners);
    }
  }

  const sharedPatterns: string[] = [];
  for (const [pattern, owners] of patternOwners.entries()) {
    if (owners.length > 1) {
      sharedPatterns.push(pattern);
    }
  }

  if (patternOwners.size === 0) {
    return compiledResult.content;
  }

  if (sharedPatterns.length > 0) {
    sections.push(["# Shared rules", ...sharedPatterns].join("\n"));
  }

  for (const template of selectedTemplates) {
    const templateRecord = template as unknown as {
      patterns?: string[];
      rules?: string[];
      label?: string;
    };
    const rawPatterns = templateRecord.patterns || templateRecord.rules || [];
    const label = templateRecord.label || formatCatalogLabel(template.id);
    const uniquePatterns = rawPatterns
      .map((entry) => entry.trim())
      .filter((entry) => {
        if (!entry || entry.startsWith("#")) {
          return false;
        }
        const owners = patternOwners.get(entry) || [];
        return owners.length === 1;
      });

    if (uniquePatterns.length > 0) {
      sections.push([`# ${label}`, ...uniquePatterns].join("\n"));
    }
  }

  return `${sections.join("\n\n")}\n`;
}

function writeCompiledFile(outputPath: string, content: string): string {
  const absolutePath = resolve(process.cwd(), outputPath);
  const targetDirectory = dirname(absolutePath);
  mkdirSync(targetDirectory, { recursive: true });
  writeFileSync(absolutePath, content, "utf8");
  return absolutePath;
}

function runCli(): void {
  const parsed = parseCliArguments(process.argv.slice(2));

  if (parsed.showHelp || !parsed.command) {
    console.log(HELP_MESSAGE);
    printMoreInfoFooter();
    return;
  }

  if (parsed.command === "list") {
    console.error("🔎 Loading available templates...");
    const templates = loadCatalogTemplates();
    const displayKeys = buildListDisplayKeys(templates);
    console.error(`📚 Found ${displayKeys.length} templates:`);
    for (const key of displayKeys) {
      console.log(`  • ${key}`);
    }
    return;
  }

  if (parsed.command !== "generate" && parsed.command !== "write") {
    throw new Error(
      `Unknown command: ${parsed.command}. Run "gitignore-gen --help" to see available commands.`,
    );
  }

  console.error("🔎 Loading template catalog...");
  const allTemplates = loadCatalogTemplates();

  console.error("🧩 Resolving selected technologies...");
  const selectedTemplates = resolveSelectedTemplates(
    parsed.selectionInput,
    allTemplates,
  );

  console.error("⚙️  Compiling .gitignore rules...");
  const compiledResult = compileGitignoreFromSelection(selectedTemplates);
  const formattedContent = buildCommentedGitignoreOutput(
    selectedTemplates,
    compiledResult,
  );

  if (parsed.command === "generate") {
    console.log(formattedContent);

    if (parsed.includeStats) {
      const summaryOutput = formatSummaryReport(
        compiledResult,
        "\n📊 Summary of technologies to be inserted:",
      );
      console.error(summaryOutput);
    }
    printMoreInfoFooter();
    return;
  }

  console.error(`💾 Writing file to ${parsed.outputPath}...`);
  const writtenPath = writeCompiledFile(parsed.outputPath, formattedContent);
  const summaryOutput = formatSummaryReport(
    compiledResult,
    "📊 Summary of inserted technologies:",
  );

  if (parsed.forceStdout) {
    console.log(formattedContent);
    console.error(`\n✅ File generated: ${writtenPath}`);
    console.error(summaryOutput);
    return;
  }

  console.log(`✅ File generated: ${writtenPath}`);
  console.log(summaryOutput);
  printMoreInfoFooter();
}

try {
  runCli();
} catch (error) {
  const errorMessage = error instanceof Error ? error.message : String(error);
  console.error(`❌ Error: ${errorMessage}`);
  process.exit(1);
}
