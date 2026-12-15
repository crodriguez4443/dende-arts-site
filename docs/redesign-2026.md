# Rediseño 2026 (rama `agus-rediseno`)

Rediseño visual del sitio sobre el mismo Astro. Diseño de referencia: canvas "Dendê Arts — Rediseño de la home" en Claude.

## Qué cambió
- **Header y footer nuevos** en `src/components/SiteHeader.astro` y `SiteFooter.astro`, montados desde `Layout.astro` (ya no hay `<Nav />` en cada página).
- **Estilos**: `public/css/dd.css` (tokens, componentes `dd-*`, páginas `hm-*`/`pg-*`). Se carga después de los CSS antiguos. Las reglas base solo aplican dentro de `.hm-page`, así el blog, el songbook y el checkout mantienen sus estilos.
- **Microinteracciones**: `src/scripts/motion.ts` (entrada al hacer scroll, parallax, inclinación 3D, botones magnéticos). Se apagan con `prefers-reduced-motion` y en pantallas táctiles.
- **Páginas rehechas**: home, `/abada-joggers/` (producto + landing unificados), `/bulk-orders/`, `/blog/` y `/blog/page-N/` (`src/components/BlogIndex.astro`), `/about/`, `/return-policy/`.
- **Alineadas al sistema**: songbook (`src/components/SongbookIndex.astro`, con búsqueda por título), páginas de cada canción, artículos del blog (`src/pages/blog/[...slug].astro`) y los banners del Abadá (`AbadaBanner*.astro`). Mismas URLs, contenido, schema e índice.
- **Landing**: `/abada-joggers-landing/` se eliminó y redirige con 301 a `/abada-joggers/` (`public/_redirects`; Netlify conserva el `?aff=` de Partnero).

## Conexiones que se mantienen (no cambiar sin revisar)
- **Swell**: init en `Layout.astro`; carrito lateral y aviso usan `cart-toggle`, `cart-count`, `#cart-sidebar`, `#cart-overlay`, `#close-cart`, `#checkout-button`, `#cart-toast` (los leen `public/js/nav.js`, `cart-utils.js`, `cart-display.js`, `cart-toast.js`). Agregar al carrito: `src/scripts/cart-add.ts` (misma lógica que antes, vía `swell.cachedCart`).
- **Producto**: `getStaticPaths` lee Swell en el build; schema Product + reseñas; la descripción sale de Swell.
- **Tracking**: GA4 / Meta / Partnero en `Layout.astro` sin cambios. Eventos: `view_item`/`ViewContent`, `add_to_cart`/`AddToCart` (item_name = nombre en Swell), `generate_lead`/`Lead` (form de grupos), `fit_finder_complete` (buscador de talla, misma clave `dendeFitResult` en localStorage).
- **Formularios de Netlify**: `contact` (home), `bulk-order` (grupos, incl. `calculated-total`, `adult-qty`, `kids-qty`), `review-form` (producto; lo procesa `netlify/functions/add-review.js`). Mismos nombres de campos. Nuevo campo opcional `topic` en contacto.
- **Lista de espera del Playbook**: el mismo Google Form.
- **Funciones de Netlify, Shippo, webhooks y redirecciones SEO**: sin cambios.
