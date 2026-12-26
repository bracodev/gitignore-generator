# `.gitignore` Generator (`@bdev-npm/gitignore-gen`)

Modular `.gitignore` generator built with **TypeScript**, **Vite**, and **Tailwind CSS v4**, featuring a **multi-language web interface (i18n)** and a **Node.js CLI**.

[![npm version](https://img.shields.io/npm/v/@bdev-npm/gitignore-gen)](https://www.npmjs.com/package/@bdev-npm/gitignore-gen)

[Español](./README.es.md) · [npm](https://www.npmjs.com/package/@bdev-npm/gitignore-gen) · [Contributing](./CONTRIBUTING.md) · [Code of Conduct](./CODE_OF_CONDUCT.md) · [License](./LICENSE) · [Notice](./NOTICE) · [Issues](https://github.com/bracodev/gitignore-generator/issues)

---

## ✨ Features

* **Short Template Names**: Use direct tool, language, or framework names (e.g., `node laravel vscode`) without category prefixes.
* **Commented Blocks**: Groups shared rules and keeps each stack, tool, or framework under its own commented header.
* **Readable Summary**: Displays included technologies, rule counts per technology, and shared rules with `--stats`.
* **Pipe-Friendly CLI**: Sends progress indicators and `--stats` reports to `stderr` when streaming `.gitignore` output to `stdout`.
* **Multi-Language Web UI (i18n)**: Automatically loads JSON translation files from `src/locales/*.json`.
* **Conflict-Free Deduplication**: Detects and groups duplicate patterns across selected templates.
* **Copy & Download**: Export the `.gitignore` file directly from the browser.

---

## 🌐 Multi-Language Support (i18n)

The web interface automatically discovers and loads translations from `src/locales/*.json` using Vite's `import.meta.glob`, saving the user's preference in `localStorage`.

### Available Languages

* 🇪🇸 **Español** (`es`)
* 🇺🇸 **English** (`en`)

### Adding a New Language

1. Duplicate `src/locales/en.json` as `src/locales/<code>.json` (for example, `pt.json` or `fr.json`).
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

3. Run `pnpm build`: the new language will automatically appear in the header selector without modifying any code.

> If a key is missing in a translation file, it automatically falls back to the default locale.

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

Runs type-checking (`tsc --noEmit`), compiles the web app separately for deployment, and builds the CLI (`dist/cli.js`).

---

## 💻 CLI Usage

The compiled CLI (`dist/cli.js`) is exposed as `gitignore-gen`. It resolves technology names directly (without category prefixes) and groups rules into commented blocks per stack, tool, or framework.

### Execution

```bash
# After installing globally or linking locally
gitignore-gen <command> [technologies...] [flags]

# Or without global installation
npx @bdev-npm/gitignore-gen <command> [technologies...] [flags]
```

### Commands

| Command    | Description                                                                                                            |
| :--------- | :--------------------------------------------------------------------------------------------------------------------- |
| `generate` | Compiles `.gitignore` rules for the specified technologies and displays a readable summary or raw output.              |
| `write`    | Writes the compiled rules directly to `.gitignore` in the current directory, with a progress indicator and statistics. |

### Flags

| Flag       | Applies to | Description                                                                                  |
| :--------- | :--------- | :------------------------------------------------------------------------------------------- |
| `--stdout` | `generate` | Prints the raw `.gitignore` content to stdout (ideal for redirection or pipes).              |
| `--stats`  | `generate` | Displays a summary with included technologies, rule counts per technology, and shared rules. |

### Examples

```bash
# Generate with a readable summary
gitignore-gen generate node laravel vscode

# Print raw content with statistics
gitignore-gen generate node typescript --stdout --stats

# Redirect output to a .gitignore file
gitignore-gen generate macos windows node --stdout > .gitignore

# Write directly to .gitignore in the current directory
gitignore-gen write node laravel vscode
```

### Output Structure

Generated `.gitignore` files are grouped by technology:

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
* **Rules per technology** — Breakdown of how many rules each selection contributes.
* **Shared rules** — Deduplicated patterns that match across multiple technologies.

---

## 🤝 Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) and our [Code of Conduct](./CODE_OF_CONDUCT.md).

* **Translate the interface:** Add a new JSON file in `src/locales/` following the schema above.
* **Expand the catalog:** Add or improve stacks, languages, editors, and frameworks in `public/data.json`.

---

## 📩 Contact & Abuse Reports

To report abuse, harassment, Code of Conduct violations, or other related matters, email **dev@braco.dev**.

---

## 📄 License

Distributed under the **MIT License**. See [LICENSE](./LICENSE) and [NOTICE](./NOTICE) for more information.

Copyright (c) 2026 Brayan Rincón (bracodev / bdev) <dev@braco.dev>