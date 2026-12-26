# Generador de `.gitignore` (`@bdev-os/gitignore-generator`)

Generador modular de archivos `.gitignore` desarrollado con **TypeScript**, **Vite** y **Tailwind CSS v4**, con **interfaz web multiidioma (i18n)** y **CLI para Node.js**.

[English](./README.md) · [Contribuir](./CONTRIBUTING.es.md) · [Código de conducta](./CODE_OF_CONDUCT.es.md) · [Licencia](./LICENSE) · [Aviso](./NOTICE)

[npm](https://www.npmjs.com/package/@bdev-npm/gitignore-gen) · [![npm version](https://img.shields.io/npm/v/@bdev-npm/gitignore-gen)](https://www.npmjs.com/package/@bdev-npm/gitignore-gen) · [Issues](https://github.com/bracodev/gitignore-generator/issues)

---

## ✨ Características

* **Interfaz web + CLI** compartiendo el mismo compilador determinista de `.gitignore`.
* **Autocompletado inteligente** entre sistemas operativos, editores, lenguajes y frameworks.
* **Salida agrupada** en bloques comentados por stack, herramienta o framework.
* **Deduplicación y resumen** con tecnologías incluidas, conteo de reglas por tecnología y reglas compartidas.
* **Soporte multiidioma (i18n)** basado en archivos JSON independientes con carga automática.
* **Copiar y descargar** el archivo `.gitignore` directamente desde el navegador.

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

Ejecuta la verificación de tipos (`tsc --noEmit`), compila la web en `dist/` y genera la CLI (`dist/cli.js`).

---

## 💻 Uso de la CLI

Ejecuta la CLI compilada con `gitignore-gen`:

```bash
gitignore-gen generate node laravel vscode
gitignore-gen generate node typescript --stdout --stats
gitignore-gen write node laravel vscode
```

* **`generate`** — Muestra las reglas generadas (soporta `--stdout` y `--stats`).
* **`write`** — Escribe las reglas directamente en `.gitignore` en el directorio actual mostrando el resumen.

---

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Dos formas directas de ayudar:

* **Traducir la interfaz:** Agrega un nuevo archivo JSON en `src/locales/` siguiendo el esquema anterior.
* **Ampliar el catálogo:** Agrega o mejora stacks, lenguajes, editores y frameworks en `public/data.json`.

---

## 📄 Licencia

Distribuido bajo la **Licencia MIT**. Consulta [LICENSE](./LICENSE) para más información.