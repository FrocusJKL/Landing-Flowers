# Landing Floristería

Landing de una sola página para una floristería de barrio con taller propio en Aguascalientes.
Sitio demostrativo: los datos comerciales pendientes están marcados con `TODO` y se muestran como
“Por confirmar” en la interfaz.

## Stack

- React 19 + TypeScript strict + Vite 8
- Tailwind CSS 4 (`@tailwindcss/vite`, tokens en `@theme` dentro de `src/styles/index.css`)
- Framer Motion para microinteracciones
- Three.js + React Three Fiber para el fondo ambiental, cargado de forma diferida
- Manrope Variable self-hosted con Fontsource

## Estructura

- `src/sections/`: secciones 01–09 de la página.
- `src/components/ui/`: primitivas visuales y de interacción.
- `src/components/layout/`: encabezado, pie y enlace de salto.
- `src/constants/`: datos de contacto pendientes y catálogo de imágenes.
- `src/i18n/`: diccionario español y andamiaje para una futura versión en inglés.
- `src/three/`: escena Three.js diferida y adaptativa.
- `public/`: imágenes AVIF/WebP, favicon, manifiesto, OG, robots, sitemap y 404 estática.

## Scripts

```bash
npm.cmd install
npm.cmd run dev
npm.cmd run format
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

En macOS/Linux puede usarse `npm` en lugar de `npm.cmd`.

## Datos por completar antes de publicar

Los valores vacíos viven en `src/constants/site.ts` y el contenido editable en `src/i18n/es.ts`.
Faltan: nombre comercial definitivo, WhatsApp, teléfono, correo, dirección, horarios, colonias y
costo de entrega, precios y disponibilidad, condiciones de la suscripción, redes sociales y dominio
de producción.

## Fotografías

Las imágenes de demostración provienen de Pexels. La autoría, las fuentes y la licencia están en
[`public/images/CREDITS.md`](public/images/CREDITS.md).

## Rendimiento auditado

Lighthouse sobre el build de producción (Chrome headless, diciembre de 2026):

| Categoría        | Móvil | Escritorio |
| ---------------- | ----- | ---------- |
| Rendimiento      | 100   | 99         |
| Accesibilidad    | 100   | 100        |
| Buenas prácticas | 100   | 100        |
| SEO              | 100   | 100        |

El presupuesto inicial se cumple: el JS principal pesa ~128 kB gzip y la escena 3D se entrega en un
chunk separado de carga diferida (~244 kB gzip). No se cargan fuentes, medios ni scripts de terceros.
