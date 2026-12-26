# Generador de `.gitignore` (`@bdev-npm/gitignore-gen`)

Generador modular de archivos `.gitignore` desarrollado con **TypeScript**, **Vite** y **Tailwind CSS v4**, con **interfaz web multiidioma (i18n)** y **CLI para Node.js**.

[![npm version](https://img.shields.io/npm/v/@bdev-npm/gitignore-gen)](https://www.npmjs.com/package/@bdev-npm/gitignore-gen)

[English](./README.md) · [npm](https://www.npmjs.com/package/@bdev-npm/gitignore-gen) · [Contribuir](./CONTRIBUTING.es.md) · [Código de conducta](./CODE_OF_CONDUCT.es.md) · [Licencia](./LICENSE) · [Aviso](./NOTICE) · [Issues](https://github.com/bracodev/gitignore-generator/issues)

---

## ✨ Características

* **Nombres cortos de plantillas**: Usa nombres directos de herramientas, lenguajes o frameworks (ej. `node laravel vscode`) sin prefijos de categoría.
* **Bloques comentados**: Agrupa reglas compartidas y mantiene cada stack, herramienta o framework bajo su propio encabezado comentado.
* **Resumen legible**: Muestra tecnologías incluidas, conteo de reglas por tecnología y reglas compartidas con `--stats`.
* **CLI compatible con pipes**: Envía indicadores de progreso y reportes `--stats` a `stderr` cuando se emite `.gitignore` por `stdout`.
* **Interfaz web multiidioma (i18n)**: Carga automáticamente archivos JSON de traducción desde `src/locales/*.json`.
* **Deduplicación sin conflictos**: Detecta y agrupa patrones repetidos entre las plantillas seleccionadas.
* **Copiar y descargar**: Exporta el archivo `.gitignore` directamente desde el navegador.

---

## 🌐 Soporte Multiidioma (i18n)

La interfaz web descubre y carga automáticamente las traducciones desde `src/locales/*.json` usando `import.meta.glob` de Vite, guardando la preferencia del usuario en `localStorage`.

### Idiomas disponibles

* 🇪🇸 **Español** (`es`)
* 🇺🇸 **English** (`en`)

### Cómo agregar un nuevo idioma

1. Duplica `src/locales/en.json` como `src/locales/<codigo>.json` (por ejemplo `pt.json` o `fr.json`).
2. Actualiza la cabecera `meta` y traduce todas las claves dentro de `messages`:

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

3. Ejecuta `pnpm build`: el nuevo idioma aparecerá automáticamente en el selector del header sin tocar el código.

> Si falta alguna clave en un archivo de traducción, se aplica *fallback* automático al idioma por defecto.

---

## 🚀 Primeros pasos

### Requisitos previos

* **Node.js** 20+
* **pnpm**

### Instalación y desarrollo

```bash
pnpm install
pnpm dev
```

Abre `http://localhost:5173/` en tu navegador.

### Compilación

```bash
pnpm build
```

Ejecuta la verificación de tipos (`tsc --noEmit`), compila la web por separado para despliegue y genera la CLI (`dist/cli.js`).

---

## 💻 Uso de la CLI

La CLI compilada (`dist/cli.js`) se expone como `gitignore-gen`. Resuelve los nombres de tecnologías directamente (sin prefijos de categoría) y agrupa las reglas en bloques comentados por stack, herramienta o framework.

### Ejecución

```bash
# Tras instalarla de forma global o enlazarla localmente
gitignore-gen <comando> [tecnologías...] [flags]

# O sin instalación global
npx @bdev-npm/gitignore-gen <comando> [tecnologías...] [flags]
```

### Comandos

| Comando | Descripción |
| :--- | :--- |
| `generate` | Compila las reglas `.gitignore` para las tecnologías indicadas y muestra un resumen legible o la salida en crudo. |
| `write` | Escribe las reglas compiladas directamente en `.gitignore` en el directorio actual, con indicador de progreso y estadísticas. |

### Flags

| Flag | Aplica a | Descripción |
| :--- | :--- | :--- |
| `--stdout` | `generate` | Imprime el contenido crudo del `.gitignore` en stdout (ideal para redirecciones o pipes). |
| `--stats` | `generate` | Muestra un resumen con tecnologías incluidas, conteo de reglas por tecnología y reglas compartidas. |

### Ejemplos

```bash
# Generar con resumen legible
gitignore-gen generate node laravel vscode

# Imprimir contenido crudo con estadísticas
gitignore-gen generate node typescript --stdout --stats

# Redirigir la salida a un archivo .gitignore
gitignore-gen generate macos windows node --stdout > .gitignore

# Escribir directamente en .gitignore en el directorio actual
gitignore-gen write node laravel vscode
```

### Estructura de salida

Los archivos `.gitignore` generados se agrupan por tecnología:

```gitignore
# === Node ===
node_modules/
npm-debug.log*
.env

# === VSCode ===
.vscode/*
!.vscode/extensions.json
```

Al usar `--stats` o `write`, la CLI informa:

* **Tecnologías incluidas** — Cantidad total de stacks, herramientas o frameworks resueltos.
* **Reglas por tecnología** — Desglose de cuántas reglas aporta cada selección.
* **Reglas compartidas** — Patrones deduplicados que coinciden entre varias tecnologías.

---

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Consulta [CONTRIBUTING.es.md](./CONTRIBUTING.es.md) y nuestro [Código de Conducta](./CODE_OF_CONDUCT.es.md).

* **Traducir la interfaz:** Agrega un nuevo archivo JSON en `src/locales/` siguiendo el esquema anterior.
* **Ampliar el catálogo:** Agrega o mejora stacks, lenguajes, editores y frameworks en `public/data.json`.

---

## 📩 Contacto y reportes de abuso

Para reportar abuso, acoso, incumplimientos del Código de Conducta u otros asuntos relacionados, escribe a **dev@braco.dev**.

---

## 📄 Licencia

Distribuido bajo la **Licencia MIT**. Consulta [LICENSE](./LICENSE) y [NOTICE](./NOTICE) para más información.

Copyright (c) 2026 Brayan Rincón (bracodev / bdev) <dev@braco.dev>
