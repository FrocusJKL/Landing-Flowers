# Changelog

Todos los cambios relevantes de este proyecto se documentan aquí.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [Versionado Semántico](https://semver.org/lang/es/).

## [Unreleased]

### Added

- Base técnica con React 19, TypeScript strict, Vite 8 y Tailwind CSS 4.
- Tokens de diseño en `src/styles/index.css` con `@theme` y tipografía Manrope Variable self-hosted.
- Tooling de calidad: Prettier, ESLint con reglas type-aware, typecheck y build.
- Sistema de componentes: botones, etiquetas, tarjetas, acordeón accesible, filtros, mapa
  ilustrativo, revelados con Framer Motion y fotografías AVIF/WebP con dimensiones explícitas.
- Contenido español completo en `src/i18n/es.ts` y andamiaje tipado para una futura traducción.
- Las nueve secciones de la landing: portada, ocasiones, ramos, proceso, suscripción, taller,
  entregas, preguntas frecuentes y contacto.
- Fondo 3D diferido con un solo `Canvas`, DPR adaptativo, pausa al ocultar la pestaña, modo de
  movimiento reducido y renderizado a demanda en móvil.
- SEO completo: metadatos, canonical, Open Graph, Twitter Card, JSON-LD de `Florist`, favicon,
  manifiesto, `robots.txt`, `sitemap.xml` y página 404 bilingüe estática sin bundle de React.
- Créditos de las fotografías de Pexels en `public/images/CREDITS.md`.
- Aviso de demostración y lista de datos comerciales pendientes en el pie de página.
- Auditoría Lighthouse con 100 en accesibilidad, buenas prácticas y SEO en móvil y escritorio.

[Unreleased]: https://github.com/example/landing-flower/commits/main
