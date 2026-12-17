# Changelog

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
