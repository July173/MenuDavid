# San Diego | Restaurante & Finca (`MenuDavid`)

Carta digital interactiva y página informativa para **San Diego Restaurante & Finca Campestre** (Caguán vía El Triunfo, Neiva, Huila, Colombia).

## Stack Técnico
- **Frontend:** React 19 + Vite 8 + React Router DOM 7
- **Estilos:** Tailwind CSS v4 (`@theme` CSS-first + `@property` para transiciones cromáticas)
- **Animación 3D:** Web Animations API (`element.animate`) + paralaje `rAF` con capas RGBA WebP generadas con Nano Banana + `RMBG-1.4`
- **Pruebas y Lint:** Vitest (`npm test`) + Oxlint (`npm run lint`)

## Variables de Entorno (`.env`)
Copia `.env.example` a `.env` y configura:
- `VITE_WHATSAPP_NUMBER`: Número de WhatsApp sin `+` (ej. `573165179537`)
- `VITE_MAPS_EMBED_URL`: URL `embed` de Google Maps / Street View del letrero de ingreso
- `VITE_MAPS_DIRECT_URL`: Enlace directo para abrir indicaciones en la app de Google Maps

## Comandos
```bash
npm install
npm run dev      # Servidor local Vite
npm test         # Pruebas unitarias (Vitest)
npm run lint     # Lint estático (Oxlint)
npm run build    # Build de producción en dist/
```

## Estructura Modular
- `src/data/` — Configuración del sitio (`siteConfig.js`), slides 3D (`heroSlides.js`), menú oficial (`menu.json`, 42 ítems) e instalaciones (`installations.json`).
- `src/hooks/` — Contexto de comanda (`CartProvider`, `useCart`), slider (`useHeroSlider`) y paralaje 3D (`usePointerParallax`).
- `src/js/` — Formateo COP, búsqueda normalizada y variantes (`menuHelper.js`), constructor de pedidos WhatsApp (`whatsapp.js`), resolución de rutas por subruta (`assetUrl.js`) y persistencia segura (`cartStorage.js`).
- `src/components/hero/` — Hero 3D por capas con tipografía dividida (`HeroSplit3D`, `HeroDishLayers`, `HeroControls`).
- `src/components/` — `Preloader`, `Navbar`, `CategoryTabs`, `MenuCard`, `MenuLightbox`, `CartDrawer`, `HomeHighlights`, `InstagramShowcase`, `SiteMapCard`, `Footer`, `LegalModal`.
- `src/pages/` — `Inicio`, `Menu`, `SitioFisico`, `NotFound`.

## Despliegue en GitHub Pages y CI/CD
- Estrategia estricta de 3 ramas: `development` ➔ `qa` ➔ `master`.
- `.github/workflows/ci.yml` valida pruebas, linter y build (`/` y subruta `/<repo>/`) en `development`, `qa` y `master`.
- `.github/workflows/deploy-pages.yml` construye con `VITE_BASE_PATH=/<repo>/` (generando además `dist/404.html` como fallback SPA) y publica en GitHub Pages cuando la propietaria del repositorio habilita **Settings → Pages → Source: GitHub Actions**.
- Configura opcionalmente las variables de repositorio en **Settings → Secrets and variables → Actions → Variables** (`VITE_WHATSAPP_NUMBER`, `VITE_MAPS_EMBED_URL`, `VITE_MAPS_DIRECT_URL`) para incluir el Street View del letrero en producción.
