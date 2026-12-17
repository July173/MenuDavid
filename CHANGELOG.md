# Changelog

## [2.1.3] - 2026-12-17
### Changed
- Actualizados 8 precios (9 valores) en `src/data/menu.json` y `src/data/heroSlides.js` de acuerdo con la carta física vigente: Churrasco (`$35.000`), BABY BEEF (`$39.000`), Bandeja paisa de la casa (`$35.000`), Pig ahumada (`$35.000`), Sancocho (`$28.000`), Pechuga de la casa (`$31.000`), Pechuga a la plancha (`$28.000`), Mojarra Frita (`$38.000`) y Picada Criolla (`$38.000` / `$68.000`).

## [2.1.2] - 2026-12-17
### Changed
- Mapa principal actualizado en [SiteMapCard.jsx](src/components/SiteMapCard.jsx), [SitioFisico.jsx](src/pages/SitioFisico.jsx), `.env.example` y workflows CI/CD para usar el pin oficial de Google Maps **`Finca SAN Diego`** (`VITE_MAPS_FINCA_EMBED_URL`, `2.8657936, -75.2187618`), conservando el Street View del letrero de desvío en la pestaña **Letrero**.
- Actualizadas las fotos `.webp` de bebidas colombianas reales en `public/images/stock/`: `Jugos Naturales` (jarra natural), `Jugo Hit` (Lulo, Mango, Mora y Tropical), `Cerveza` (Club Colombia Dorada y Águila), `Agua Mineral` (Agua Cristal sobre pizarra oscura) y `Bretaña` (botella fría Postobón con vaso y limón).

## [2.1.1] - 2026-12-17
### Added
- Resolución universal de rutas públicas (`src/js/assetUrl.js`, `VITE_BASE_PATH`, `<BrowserRouter basename>`) y fallback SPA automático (`dist/404.html` desde `vite.config.js`) para funcionar tanto en raíz (`/`) como en subruta de GitHub Pages (`/MenuDavid/`).
- Workflows de GitHub Actions: `.github/workflows/ci.yml` (`development`, `qa`, `master`) y `.github/workflows/deploy-pages.yml` (publicación a GitHub Pages).
- Pruebas unitarias adicionales (`src/tests/assetUrl.test.js`) y documentación de despliegue en `README.md`.

## [2.1.0] - 2026-12-17
### Added
- Pantalla de carga de marca (`Preloader.jsx`) con el emblema rojo/palmas oficial (`public/images/san-diego-emblem.webp`) respetando `prefers-reduced-motion`.
- Sección oficial de Instagram (`InstagramShowcase.jsx`) en `/sitio-fisico` con reproductor del reel de ruta de acceso (`DgQFvdwxbQZ`) y tarjetas hacia los reels y publicaciones oficiales de `@san_diegofinca` (`DgQHN5kxRX1`, `DgQFgmjEUXP`).
- Datos reales de contacto verificados en `siteConfig.js` y `Footer.jsx`: dirección `Caguán vía El Triunfo, Neiva, Huila, Colombia`, correo `salazarospinadavidsantiago@gmail.com`, teléfono `+57 316 5179537` y Messenger `balneario San Diego`.

### Fixed
- Reemplazo de fotografías inconsistentes o desalineadas en `menu.json` e `installations.json` (`Zonas Verdes`, `Gaseosa 1.5 L`, `Gaseosa PET`, `Bretaña`, `Jugo Hit`, `Gatorade`, `Agua Mineral`, `Lomo de cerdo`, `Choripapa`, `Papa Criolla`, `Aborrajado Valluno`) por imágenes WebP optimizadas acordes a cada producto/espacio.
- Ajuste del flujo modular de `Footer.jsx` y mejora de quiebre en correo largo para móviles de `360px`/`390px`.

## [2.0.0] - 2026-12-17
### Added
- Hero 3D interactivo por capas (`HeroSplit3D`, `HeroDishLayers`, `HeroControls`) con tipografía dividida (`SAN` / `DIEGO`), transiciones cromáticas (`@property`) y paralaje en WebP RGBA reales procesados desde las fotos del negocio con Nano Banana + recorte alfa.
- Comanda / carrito multi-plato (`CartDrawer`, `CartProvider`, `cartStorage.js`) con selector de presentaciones/sabores en `MenuCard` y envío unificado a WhatsApp.
- Barra fija de categorías (`CategoryTabs`) con indicador dorado animado, búsqueda insensible a tildes y lightbox accesible con tecla `Escape`.
- Modales legales funcionales de Términos y Condiciones y Habeas Data (`LegalModal`) y página `NotFound` (`*`).
- Suite de pruebas unitarias con Vitest (`src/tests/`).

### Fixed
- Migración de tokens a `@theme` de Tailwind CSS v4 en `src/css/index.css` (restaurando colores `primary`, `bg-dark`, `bg-card`, `accent-blue` y tipografías).
- Reemplazo del mapa placeholder de Cali por el Street View real del letrero de ingreso en Huila (`VITE_MAPS_EMBED_URL` + enlace directo).
- Conversión completa de activos a WebP optimizados (reduciendo ~25 MB de pesos en imágenes originales) y reemplazo de 3 URLs rotas (`404`/`ORB`) y 2 imágenes incorrectas por fotos reales libres de uso comercial.
- Eliminación de `.env` del tracking de Git y configuración de ramas `development`, `qa` y `master`.
