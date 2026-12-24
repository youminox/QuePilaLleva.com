# QuePilaLleva.com

Guía técnica en español especializada en identificar la pila exacta por marca, modelo de dispositivo y código IEC/ANSI, con base de datos verificada de equivalencias entre fabricantes y comparativas de pilas, cargadores y comprobadores en Amazon España (`charlielingan-21`) y Amazon USA/Latam (`charlielingan-20`).

## Arquitectura y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Vercel ISR (`revalidate = 86400`).
- **Artículos totales:** 220 (120 transaccionales + 100 informativos, 0% canibalización).
- **Imágenes WebP:** 20 fotografías realistas `< 100 KB` en artículos transaccionales de la Ola Inicial.
- **Bóveda ISR (`revalidate = 86400`):** 44 artículos activos Día 1 (20%) + 176 artículos en bóveda (80%) liberados progresivamente día a día (20% mensual).
- **Comandos útiles:**
  - `node scripts/manage_vault.mjs status` — Ver estado de artículos activos vs bóveda.
  - `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda.
  - `node scripts/audit-site.mjs` — Auditoría técnica SEO, imágenes, AdSense, Amazon y página de propietario.

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Perú — `info@charlielingan.com`).
