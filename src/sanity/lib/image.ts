import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';
import { dataset, isSanityConfigured, projectId } from '../env';

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export function urlFor(source: SanityImageSource) {
  if (!builder) {
    return null;
  }
  return builder.image(source);
}

export function resolveFilmImageUrl(
  stillImage: unknown,
  fallbackPath?: string | null,
  width = 1200,
): string {
  if (stillImage && typeof stillImage === 'object' && 'asset' in stillImage) {
    const asset = (stillImage as { asset?: { url?: string; _ref?: string } }).asset;
    if (asset?.url) {
      return asset.url;
    }
    if (asset?._ref && builder) {
      return builder.image(stillImage as SanityImageSource).width(width).auto('format').url();
    }
  }
  return fallbackPath || '/images/the-quiet-harbor.png';
}
