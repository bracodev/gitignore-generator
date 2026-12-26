# Contributing to `.gitignore` Generator

Thank you for considering contributing to **`.gitignore` Generator** (`@bdev-npm/gitignore-gen`)!

## How to Contribute

1. Fork the repository.
2. Create a new branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. Install dependencies using `pnpm`:
   ```bash
   pnpm install
   ```
4. Make your changes following the modular structure in `src/` and/or update templates in `public/data.json` or translations in `src/locales/`.
5. Verify that TypeScript checks and the production build pass:
   ```bash
   pnpm build
   ```
6. Commit using Conventional Commits (emojis welcome):
   ```bash
   git commit -m "✨ feat: add new template category"
   ```
7. Push your branch and open a Pull Request against `main`.

## Guidelines

- Keep modules focused by responsibility (`types.ts`, `catalog.service.ts`, `gitignore.compiler.ts`, `dom.view.ts`, `main.ts`).
- Keep `public/data.json` valid JSON with clean, deduplicated rules per technology.
- Ensure `pnpm build` completes with zero TypeScript errors.
- Follow our [Code of Conduct](./CODE_OF_CONDUCT.md).
- For abuse reports or related matters, email **dev@braco.dev**.
