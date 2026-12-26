# Contribuir al Generador de `.gitignore`

¡Gracias por tu interés en contribuir al **Generador de `.gitignore`** (`@bdev-npm/gitignore-gen`)!

## Cómo contribuir

1. Haz un fork del repositorio.
2. Crea una nueva rama desde `main`:
   ```bash
   git checkout -b feat/nombre-de-tu-cambio
   ```
3. Instala las dependencias con `pnpm`:
   ```bash
   pnpm install
   ```
4. Realiza tus cambios respetando la estructura modular en `src/` y/o actualiza plantillas en `public/data.json` o traducciones en `src/locales/`.
5. Verifica que la validación de TypeScript y el build de producción pasen sin errores:
   ```bash
   pnpm build
   ```
6. Haz commit usando Conventional Commits (se agradecen emojis):
   ```bash
   git commit -m "✨ feat: add new template category"
   ```
7. Sube tu rama y abre un Pull Request hacia `main`.

## Lineamientos

- Mantén cada módulo enfocado en una sola responsabilidad (`types.ts`, `catalog.service.ts`, `gitignore.compiler.ts`, `dom.view.ts`, `main.ts`).
- Mantén `public/data.json` como JSON válido con reglas limpias y deduplicadas por tecnología.
- Asegúrate de que `pnpm build` termine sin errores de TypeScript.
- Sigue nuestro [Código de Conducta](./CODE_OF_CONDUCT.es.md).
- Para reportes de abuso o asuntos relacionados, escribe a **dev@braco.dev**.
