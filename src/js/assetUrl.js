/**
 * Resolves a public-root asset path against Vite's configured BASE_URL
 * so assets load cleanly at both domain root ('/') and subpaths (e.g. '/MenuDavid/').
 *
 * @param {string} assetPath Relative or root-leading asset path or external URL.
 * @param {string} [baseUrl=import.meta.env.BASE_URL] Configured Vite base URL.
 * @returns {string} Resolved URL safe for <img src>.
 */
export function resolveAssetUrl(assetPath, baseUrl = import.meta.env.BASE_URL || '/') {
  if (!assetPath || typeof assetPath !== 'string') return '';
  if (
    /^(https?:)?\/\//i.test(assetPath) ||
    assetPath.startsWith('data:') ||
    assetPath.startsWith('blob:')
  ) {
    return assetPath;
  }

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  if (normalizedBase !== '/' && assetPath.startsWith(normalizedBase)) {
    return assetPath;
  }

  const trimmedPath = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${trimmedPath}`;
}
