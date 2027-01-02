## [Unreleased]

### Added
- **Data minification script** (`src/scripts/minify-data.ts`): reads `src/data/data.json`, strips whitespace via `JSON.parse`/`JSON.stringify`, writes the minified output to `public/data.json`, and reports byte savings.
- **`build:data` npm script**: runs the TypeScript minification script directly with Node (`--experimental-strip-types`) without extra dependencies.

### Changed
- **`dev`, `build`, and `prepublishOnly` scripts**: now execute `pnpm build:data` first to ensure `public/data.json` is always up to date and minified.