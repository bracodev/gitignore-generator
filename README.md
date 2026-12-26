## 💻 CLI Usage

The compiled CLI (`dist/cli.js`) is exposed as `gitignore-gen`. It resolves bare technology names directly (no category prefixes like `frameworks.` or `editor.` required) and outputs rules grouped into commented blocks per stack, tool, or framework.

[Español](./README.es.md) · [Contributing](./CONTRIBUTING.md) · [Code of Conduct](./CODE_OF_CONDUCT.md) · [License](./LICENSE) · [Notice](./NOTICE)


[npm](https://www.npmjs.com/package/@bdev-npm/gitignore-gen) · [![npm version](https://img.shields.io/npm/v/@bdev-npm/gitignore-gen)](https://www.npmjs.com/package/@bdev-npm/gitignore-gen) · [Issues](https://github.com/bracodev/gitignore-generator/issues)

---

## ✨ Features

- 🧩 **Short Template Names**: Use direct tool, language, or framework names (e.g., `node,vscode,laravel`) without category prefixes.
- 💬 **Commented Output Blocks**: Groups shared rules under `# Shared rules` and keeps each stack, tool, or framework under its own commented header.
- 📊 **Readable Summary Reports**: Displays included technologies, rule counts per technology, and shared rule totals with `--stats` (no raw JSON dumps).
- 🔌 **Pipe-Friendly CLI**: Sends progress indicators and `--stats` reports to `stderr` when streaming `.gitignore` output to `stdout`.
- 🌐 **Web Interface**: Built with TypeScript and Vite in dark mode (`#09090b`, `#18181b`, `#22d3ee`, `#a855f7`).
- 📦 **Zero-Conflict Deduplication**: Automatically detects and groups duplicate patterns shared across selected templates.

---

## 📦 Installation

### Using `pnpm` (recommended)

```bash
# After installing globally or linking locally
gitignore-gen <command> [technologies...] [flags]

# Or without installing globally
npx @bdev-os/gitignore-generator <command> [technologies...] [flags]
```

### Commands

| Command    | Description                                                                                                           |
| :--------- | :-------------------------------------------------------------------------------------------------------------------- |
| `generate` | Compiles `.gitignore` rules for the requested technologies and prints a human-readable summary or raw output.         |
| `write`    | Writes the compiled rules directly to `.gitignore` in the current directory with progress feedback and summary stats. |

### Flags

| Flag       | Applies to | Description                                                                                         |
| :--------- | :--------- | :-------------------------------------------------------------------------------------------------- |
| `--stdout` | `generate` | Prints the raw `.gitignore` content directly to stdout (ideal for piping or redirecting to a file). |
| `--stats`  | `generate` | Includes a summary with included technologies, per-technology rule counts, and shared rules.        |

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