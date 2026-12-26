# @bdev-os/gitignore-generator

> Generador limpio y modular de `.gitignore`, disponible como **aplicación web en modo oscuro** y como **CLI en Node.js (`gitignore-gen`)**.

[English](./README.md) · [Contribuir](./CONTRIBUTING.es.md) · [Código de conducta](./CODE_OF_CONDUCT.es.md) · [Licencia](./LICENSE) · [Aviso](./NOTICE)

[npm](https://www.npmjs.com/package/@bdev-npm/gitignore-gen) · [![npm version](https://img.shields.io/npm/v/@bdev-npm/gitignore-gen)](https://www.npmjs.com/package/@bdev-npm/gitignore-gen) · [Issues](https://github.com/bracodev/gitignore-generator/issues)

---

## ✨ Características

- 🧩 **Nombres cortos de plantillas**: Usa directamente el nombre de la herramienta, lenguaje o framework (por ejemplo, `node,vscode,laravel`) sin prefijos de categoría.
- 💬 **Bloques comentados**: Agrupa las reglas repetidas bajo `# Shared rules` y mantiene cada stack, herramienta o framework en su propio bloque comentado.
- 📊 **Resúmenes legibles**: Muestra las tecnologías incluidas, la cantidad de reglas por tecnología y las reglas compartidas con `--stats` (sin volcar JSON crudo).
- 🔌 **Compatible con pipes**: Envía los indicadores de progreso y el reporte `--stats` a `stderr` cuando se imprime el `.gitignore` en `stdout`.
- 🌐 **Interfaz web**: Construida con TypeScript y Vite en modo oscuro (`#09090b`, `#18181b`, `#22d3ee`, `#a855f7`).
- 📦 **Deduplicación automática**: Detecta y agrupa las reglas compartidas entre las tecnologías seleccionadas.

---

## 📦 Instalación

### Con `pnpm` (recomendado)

```bash
pnpm add -D @bdev-os/gitignore-generator
```

O de forma global:

```bash
pnpm add -g @bdev-os/gitignore-generator
```

### Desarrollo local

```bash
git clone [https://github.com/bracodev/gitignore-generator.git](https://github.com/bracodev/gitignore-generator.git)
cd gitignore-generator
pnpm install
pnpm build
```

---

## 🖥️ Uso de la CLI (`gitignore-gen`)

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

### Ejemplos

Listar todas las plantillas disponibles:

```bash
gitignore-gen list
```

Previsualizar un `.gitignore` en la terminal sin escribir en disco:

```bash
gitignore-gen generate node,vscode,laravel
```

Previsualizar un `.gitignore` y ver el resumen (enviado a `stderr` para no romper *pipes*):

```bash
gitignore-gen generate node,vscode --stats
```

Escribir directamente en `.gitignore` y mostrar el resumen resultante:

```bash
gitignore-gen write node,vscode,laravel
```

Escribir en una ruta o archivo personalizado:

```bash
gitignore-gen write node,vscode -o .gitignore.local
```

Escribir en disco mientras se envía el contenido a `stdout` y el resumen a `stderr`:

```bash
gitignore-gen write node,vscode --stdout --stats > .gitignore
```

> **Consejo:** Si dos categorías comparten exactamente el mismo nombre, puedes desambiguar usando `categoria:perfil` (tal como lo muestra `gitignore-gen list`).

### Ejemplo de salida con resumen

```text
✅ File generated: /ruta/al/proyecto/.gitignore
📊 Summary of inserted technologies:
📦 Technologies (2):
   • Node.js: 24 file type rules
   • Visual Studio Code: 12 file type rules
🔁 Shared file type rules: 3
```

---

## 🛠️ Scripts

| Comando               | Descripción                                                               |
| :-------------------- | :------------------------------------------------------------------------ |
| `pnpm dev`            | Inicia el servidor de desarrollo de Vite para la app web.                 |
| `pnpm build`          | Verifica tipos, compila la web (`dist/`) y genera el CLI (`dist/cli.js`). |
| `pnpm build:cli`      | Compila el bundle del CLI en Node.js con `tsup` (ESM + `.d.ts`).          |
| `pnpm preview`        | Previsualiza localmente el build de producción de la web.                 |
| `pnpm prepublishOnly` | Ejecuta el build completo antes de publicar en npm.                       |

---

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor revisa [CONTRIBUTING.es.md](./CONTRIBUTING.es.md) y [CODE_OF_CONDUCT.es.md](./CODE_OF_CONDUCT.es.md) antes de abrir un pull request.

---

## 📄 Licencia

Licencia MIT — consulta [LICENSE](./LICENSE) y [NOTICE](./NOTICE) para más detalles.

Copyright (c) 2026 Brayan Rincón (bracodev / bdev) `<hi@braco.dev>`