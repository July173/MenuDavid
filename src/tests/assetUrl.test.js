import { describe, expect, it } from 'vitest';
import { resolveAssetUrl } from '../js/assetUrl';
import { normalizeBasePath } from '../../vite.config';

describe('resolveAssetUrl', () => {
  it('keeps root-relative paths unchanged when baseUrl is root', () => {
    expect(resolveAssetUrl('/images/LimonadaCoco.webp', '/')).toBe('/images/LimonadaCoco.webp');
    expect(resolveAssetUrl('logodavid.jpg', '/')).toBe('/logodavid.jpg');
  });

  it('prepends repository subpath cleanly for GitHub Pages builds', () => {
    expect(resolveAssetUrl('/images/LimonadaCoco.webp', '/MenuDavid/')).toBe(
      '/MenuDavid/images/LimonadaCoco.webp'
    );
    expect(resolveAssetUrl('/hero/hamburguesa-main.webp', '/MenuDavid')).toBe(
      '/MenuDavid/hero/hamburguesa-main.webp'
    );
    expect(resolveAssetUrl('/MenuDavid/logodavid.jpg', '/MenuDavid/')).toBe(
      '/MenuDavid/logodavid.jpg'
    );
  });

  it('leaves external and data URLs untouched and handles empty inputs', () => {
    expect(resolveAssetUrl('https://example.com/photo.webp', '/MenuDavid/')).toBe(
      'https://example.com/photo.webp'
    );
    expect(resolveAssetUrl('data:image/png;base64,abc', '/MenuDavid/')).toBe(
      'data:image/png;base64,abc'
    );
    expect(resolveAssetUrl('', '/MenuDavid/')).toBe('');
  });
});

describe('normalizeBasePath', () => {
  it('normalizes empty, root, and subpath values cleanly', () => {
    expect(normalizeBasePath(undefined)).toBe('/');
    expect(normalizeBasePath('/')).toBe('/');
    expect(normalizeBasePath('MenuDavid')).toBe('/MenuDavid/');
    expect(normalizeBasePath('/MenuDavid/')).toBe('/MenuDavid/');
  });
});
