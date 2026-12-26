# @bdev-os/gitignore-generator

> Clean, modular `.gitignore` generator available as both a **dark-mode Web App** and a **Node.js CLI (`gitignore-gen`)**.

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
pnpm add -D @bdev-os/gitignore-generator
```

Or run it globally:

```bash
pnpm add -g @bdev-os/gitignore-generator
```

### Local Development

```bash
git clone [https://github.com/bracodev/gitignore-generator.git](https://github.com/bracodev/gitignore-generator.git)
cd gitignore-generator
pnpm install
pnpm build
```

---

## 🖥️ CLI Usage (`gitignore-gen`)

```text
Usage:
  gitignore-gen list
  gitignore-gen generate <tool1,tool2,...> [--stats]
  gitignore-gen write <tool1,tool2,...> [-o <file>] [--stdout] [--stats]

Commands:
  list                 List all available templates (tool, language, framework).
  generate             Print the compiled .gitignore to stdout without writing to disk.
  write                Write the compiled .gitignore to disk and show the resulting summary.

Options:
  -o, --output <file>  Target output file path (default: .gitignore).
  --stats              Include the formatted summary report.
  --stdout             Print the compiled .gitignore to stdout instead of only writing.
  -h, --help           Show this help message.
```

### Examples

List all available templates:

```bash
gitignore-gen list
```

Preview a `.gitignore` in the terminal without writing to disk:

```bash
gitignore-gen generate node,vscode,laravel
```

Preview a `.gitignore` and show the summary report (sent to `stderr` so pipes remain clean):

```bash
gitignore-gen generate node,vscode --stats
```

Write directly to `.gitignore` and display the resulting summary:

```bash
gitignore-gen write node,vscode,laravel
```

Write to a custom file path:

```bash
gitignore-gen write node,vscode -o .gitignore.local
```

Write to disk while streaming the generated content to `stdout` and printing the summary to `stderr`:

```bash
gitignore-gen write node,vscode --stdout --stats > .gitignore
```

> **Tip:** If two categories ever share the same template name, you can disambiguate with `category:profile` (as shown by `gitignore-gen list`).

### Sample Output Summary

```text
✅ File generated: /path/to/project/.gitignore
📊 Summary of inserted technologies:
📦 Technologies (2):
   • Node.js: 24 file type rules
   • Visual Studio Code: 12 file type rules
🔁 Shared file type rules: 3
```

---

## 🛠️ Scripts

| Command               | Description                                                                             |
| :-------------------- | :-------------------------------------------------------------------------------------- |
| `pnpm dev`            | Starts the Vite development server for the web app.                                     |
| `pnpm build`          | Runs type checking, builds the web app (`dist/`), and compiles the CLI (`dist/cli.js`). |
| `pnpm build:cli`      | Compiles the Node.js CLI bundle with `tsup` (ESM + `.d.ts`).                            |
| `pnpm preview`        | Previews the production web build locally.                                              |
| `pnpm prepublishOnly` | Runs the full build before publishing to npm.                                           |

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) before opening a pull request.

---

## 📄 License

MIT License — see [LICENSE](./LICENSE) and [NOTICE](./NOTICE) for details.

Copyright (c) 2026 Brayan Rincón (bracodev / bdev) `<hi@braco.dev>`