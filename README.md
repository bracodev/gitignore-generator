# `.gitignore` Generator (`@bdev-npm/gitignore-gen`)

Modular `.gitignore` generator built with **TypeScript**, **Vite**, and **Tailwind CSS v4**, featuring a **multi-language web interface (i18n)** and a **Node.js CLI**.

[![npm version](https://img.shields.io/npm/v/@bdev-npm/gitignore-gen)](https://www.npmjs.com/package/@bdev-npm/gitignore-gen)

[Español](./README.es.md) · [npm](https://www.npmjs.com/package/@bdev-npm/gitignore-gen) · [Contributing](./CONTRIBUTING.md) · [Code of Conduct](./CODE_OF_CONDUCT.md) · [License](./LICENSE) · [Notice](./NOTICE) · [Issues](https://github.com/bracodev/gitignore-generator/issues)

---

## ✨ Features

* **Short Template Names**: Use direct tool, language, or framework names (e.g., `node laravel vscode`) without category prefixes.
* **Commented Output Blocks**: Groups shared rules under `# Shared rules` and keeps each stack, tool, or framework under its own commented header.
* **Readable Summary Reports**: Displays included technologies, rule counts per technology, and shared rule totals with `--stats` (no raw JSON dumps).
* **Pipe-Friendly CLI**: Sends progress indicators and `--stats` reports to `stderr` when streaming `.gitignore` output to `stdout`.
* **Multi-Language Web UI (i18n)**: Loads translations automatically from standalone JSON locale files in `src/locales/*.json`.
* **Zero-Conflict Deduplication**: Automatically detects and groups duplicate patterns shared across selected templates.
* **Copy & Download**: Export generated `.gitignore` files directly from the browser.

---

## 🌐 Multi-Language Support (i18n)

The web interface discovers and loads translations automatically from `src/locales/*.json` via Vite's `import.meta.glob` and persists the user's preference in `localStorage`.

### Available Languages

* 🇪🇸 **Español** (`es`)
* 🇺🇸 **English** (`en`)

### Adding a New Language

1. Duplicate `src/locales/en.json` as `src/locales/<code>.json` (e.g. `pt.json`, `fr.json`).
2. Update the `meta` header and translate all keys inside `messages`:

```json
{
  "meta": {
    "code": "pt",
    "abbr": "PT",
    "name": "Português",
    "englishName": "Portuguese",
    "flag": "🇧🇷"
  },
  "messages": {
    "metaTitle": "Gerador de .gitignore",
    "heroSubtitle": "..."
  }
}
```

3. Run `pnpm build` — the new language appears automatically in the header selector.

> Missing keys automatically fall back to the default locale.

---

## 🚀 Getting Started

### Prerequisites

* **Node.js** 20+
* **pnpm**

### Installation & Development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:5173/` in your browser.

### Build

```bash
pnpm build
```

This runs TypeScript type-checking (`tsc --noEmit`), compiles the web app separately for deployment, and bundles the CLI (`dist/cli.js`).

---

## 💻 CLI Usage

The compiled CLI (`dist/cli.js`) is exposed as `gitignore-gen`. It resolves bare technology names directly (no category prefixes required) and outputs rules grouped into commented blocks per stack, tool, or framework.

### Running the CLI

```bash
# After installing globally or linking locally
gitignore-gen <command> [technologies...] [flags]

# Or without installing globally
npx @bdev-npm/gitignore-gen <command> [technologies...] [flags]
```

### Commands

| Command | Description |
| :--- | :--- |
| `generate` | Compiles `.gitignore` rules for the requested technologies and prints a human-readable summary or raw output. |
| `write` | Writes the compiled rules directly to `.gitignore` in the current directory with progress feedback and summary stats. |

### Flags

| Flag | Applies to | Description |
| :--- | :--- | :--- |
| `--stdout` | `generate` | Prints the raw `.gitignore` content directly to stdout (ideal for piping or redirecting to a file). |
| `--stats` | `generate` | Includes a summary with included technologies, per-technology rule counts, and shared rules. |

### Examples

```bash
# Generate with a human-readable summary
gitignore-gen generate node laravel vscode

# Print raw .gitignore content with stats
gitignore-gen generate node typescript --stdout --stats

# Pipe raw output to a custom file
gitignore-gen generate macos windows node --stdout > .gitignore

# Write directly to .gitignore in the current directory
gitignore-gen write node laravel vscode
```

### Example Output Structure

Generated `.gitignore` files are grouped cleanly by technology:

```gitignore
# === Node ===
node_modules/
npm-debug.log*
.env

# === VSCode ===
.vscode/*
!.vscode/extensions.json
```

When using `--stats` or `write`, the CLI reports:

* **Included technologies** — Total number of resolved stacks, tools, or frameworks.
* **Rules per technology** — Breakdown of rule counts contributed by each selection.
* **Shared rules** — Deduplicated patterns overlapping across multiple technologies.

---

## 🤝 Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) and our [Code of Conduct](./CODE_OF_CONDUCT.md).

* **Translate the UI:** Add a new locale file in `src/locales/` following the schema above.
* **Expand the template catalog:** Add or refine stacks, languages, editors, and frameworks in `public/data.json`.

---

## 📩 Contact & Abuse Reports

To report abuse, harassment, Code of Conduct violations, or other related matters, contact **dev@braco.dev**.

---

## 📄 License

Distributed under the **MIT License**. See [LICENSE](./LICENSE) and [NOTICE](./NOTICE) for more information.

Copyright (c) 2026 Brayan Rincón (bracodev / bdev) <dev@braco.dev>
