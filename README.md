# ⚡ `.gitignore` Generator

> A fast, modular, dark-mode `.gitignore` file generator built with **TypeScript** and **Vite**. Search technologies in real time, combine multiple profiles, deduplicate rules automatically, and inspect shared pattern metrics before copying or downloading.

![Version](https://img.shields.io/badge/version-0.0.2-22d3ee?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.x-a855f7?style=flat-square&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-18181b?style=flat-square)

🌐 **English** | [Español](./README.es.md)

---

## ✨ Features

- **Real-time autocomplete** with keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`).
- **Local catalog (`public/data.json`)** with zero CORS issues when running locally or deployed as static assets.
- **Automatic rule deduplication** across combined OS, IDE, framework, language, and tooling templates.
- **Generation summary legend** showing:
  - Total number of included technologies
  - Total number of shared rules (patterns present in 2+ selected profiles)
  - Per-technology unique rule count
- **One-click actions**: copy the generated output to the clipboard or download it directly as `.gitignore`.
- **Modular TypeScript architecture** compiled cleanly from `src/` to `dist/`.
- **High-contrast dark UI** built with pure CSS custom properties (`#09090b`, `#18181b`, `#22d3ee`, `#a855f7`).

---

## 🗂️ Project Structure

```text
gitignore-generator/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── data.json
└── src/
    ├── types.ts
    ├── catalog.service.ts
    ├── gitignore.compiler.ts
    ├── dom.view.ts
    ├── main.ts
    ├── styles.css
    └── vite-env.d.ts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **pnpm**

### Installation & Development

```bash
pnpm install
pnpm dev
```

### Build & Preview

```bash
pnpm build
pnpm preview
```

The production bundle is generated inside `dist/`, including `dist/data.json`.

---

## 🧩 Architecture Overview

| Module                      | Responsibility                                                                                        |
| :-------------------------- | :---------------------------------------------------------------------------------------------------- |
| `src/types.ts`              | Strict TypeScript interfaces for raw catalog data, templates, stats, and banners                      |
| `src/catalog.service.ts`    | Fetches `data.json`, normalizes categories/templates, and filters autocomplete suggestions            |
| `src/gitignore.compiler.ts` | Deduplicates patterns, calculates per-technology and shared rule metrics, and triggers file downloads |
| `src/dom.view.ts`           | Centralizes DOM element queries and rendering (suggestions, chips, summary legend, alerts)            |
| `src/main.ts`               | Holds application state, binds event listeners, and orchestrates the full workflow                    |

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and our [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) before submitting a pull request.

---

## 📄 License & Attribution

Licensed under the [MIT License](./LICENSE). See [NOTICE](./NOTICE) for attribution details.

Copyright (c) 2026 **Brayan Rincón (bracodev / bdev)** <hi@braco.dev> — [braco.dev](https://braco.dev)