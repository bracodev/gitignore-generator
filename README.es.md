# ⚡ Generador de `.gitignore`

> Generador rápido, modular y en modo oscuro de archivos `.gitignore` construido con **TypeScript** y **Vite**. Busca tecnologías en tiempo real, combina múltiples perfiles, deduplica reglas automáticamente y revisa métricas de patrones compartidos antes de copiar o descargar.

![Version](https://img.shields.io/badge/version-0.0.2-22d3ee?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.x-a855f7?style=flat-square&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-18181b?style=flat-square)

[English](./README.md) | 🌐 **Español**

---

## ✨ Características

- **Autocompletado en tiempo real** con navegación por teclado (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`).
- **Catálogo local (`public/data.json`)** sin problemas de CORS al ejecutarse en local o desplegarse como sitio estático.
- **Deduplicación automática de reglas** al combinar sistemas operativos, IDEs, frameworks, lenguajes y herramientas.
- **Leyenda resumen al generar** que muestra:
  - Total de tecnologías incluidas
  - Total de reglas compartidas (patrones presentes en 2 o más perfiles)
  - Conteo de reglas únicas por tecnología
- **Acciones en un clic**: copia el resultado al portapapeles o descárgalo directamente como `.gitignore`.
- **Arquitectura modular en TypeScript** compilada de `src/` a `dist/`.
- **Interfaz oscura de alto contraste** con variables CSS puras (`#09090b`, `#18181b`, `#22d3ee`, `#a855f7`).

---

## 🗂️ Estructura del Proyecto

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

## 🚀 Cómo empezar

### Requisitos

- **Node.js** 18+
- **pnpm**

### Instalación y desarrollo

```bash
pnpm install
pnpm dev
```

### Compilación y vista previa

```bash
pnpm build
pnpm preview
```

El resultado de producción se exporta dentro de `dist/`, incluyendo `dist/data.json`.

---

## 🧩 Arquitectura

| Módulo                      | Responsabilidad                                                                             |
| :-------------------------- | :------------------------------------------------------------------------------------------ |
| `src/types.ts`              | Interfaces estrictas de TypeScript para catálogo crudo, plantillas, estadísticas y alertas  |
| `src/catalog.service.ts`    | Carga `data.json`, normaliza categorías/plantillas y filtra sugerencias                     |
| `src/gitignore.compiler.ts` | Deduplica patrones, calcula métricas por tecnología y compartidas, y dispara descargas      |
| `src/dom.view.ts`           | Centraliza las referencias y el renderizado del DOM (sugerencias, chips, leyenda y alertas) |
| `src/main.ts`               | Mantiene el estado, conecta eventos y coordina el flujo completo                            |

---

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Lee [CONTRIBUTING.es.md](./CONTRIBUTING.es.md) y nuestro [CODE_OF_CONDUCT.es.md](./CODE_OF_CONDUCT.es.md) antes de enviar un pull request.

---

## 📄 Licencia y atribución

Distribuido bajo la [Licencia MIT](./LICENSE). Consulta [NOTICE](./NOTICE) para más detalles de atribución.

Copyright (c) 2026 **Brayan Rincón (bracodev / bdev)** <hi@braco.dev> — [braco.dev](https://braco.dev)