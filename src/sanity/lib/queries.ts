import { groq } from 'next-sanity';
import { client } from './client';
import { resolveFilmImageUrl } from './image';
import type {
  FilmItem,
  PageBlock,
  PageData,
  ReviewItem,
  SiteSettingsData,
} from './types';

interface RawReview {
  _id: string;
  reviewerName: string;
  headline: string;
  overallScore?: number | null;
  storyScore?: number | null;
  performancesScore?: number | null;
  visualsScore?: number | null;
  body?: ReviewItem['body'];
  spoilers?: ReviewItem['spoilers'];
  publishedAt?: string | null;
}

interface RawFilm {
  _id: string;
  title: string;
  slug: string;
  releaseYear: number;
  genre: string;
  runtimeMinutes: number;
  director?: string | null;
  synopsis: string;
  stillImage?: FilmItem['stillImage'];
  isEditorsPick?: boolean;
  cardActionLabel?: string | null;
  reviews?: RawReview[];
}

const DEFAULT_SETTINGS: SiteSettingsData = {
  siteTitle: 'Second Take',
  navLinks: [{ label: 'Films', href: '/films' }],
};

export function computeReviewScore(review: RawReview): number | null {
  if (typeof review.overallScore === 'number' && !Number.isNaN(review.overallScore)) {
    return Math.round(review.overallScore * 100) / 100;
  }
  const scores = [
    review.storyScore,
    review.performancesScore,
    review.visualsScore,
  ].filter((value): value is number => typeof value === 'number' && !Number.isNaN(value));

  if (scores.length === 0) {
    return null;
  }
  const avg = scores.reduce((sum, val) => sum + val, 0) / scores.length;
  return Math.round(avg * 100) / 100;
}

function normalizeFilm(raw: RawFilm): FilmItem {
  const normalizedReviews: ReviewItem[] = (raw.reviews ?? []).map((rev) => ({
    _id: rev._id,
    reviewerName: rev.reviewerName,
    headline: rev.headline,
    overallScore: rev.overallScore ?? null,
    storyScore: rev.storyScore ?? null,
    performancesScore: rev.performancesScore ?? null,
    visualsScore: rev.visualsScore ?? null,
    computedScore: computeReviewScore(rev),
    body: rev.body ?? [],
    spoilers: rev.spoilers ?? null,
    publishedAt: rev.publishedAt ?? null,
  }));

  const scored = normalizedReviews
    .map((r) => r.computedScore)
    .filter((score): score is number => typeof score === 'number');

  const averageRating =
    scored.length > 0
      ? Math.round((scored.reduce((a, b) => a + b, 0) / scored.length) * 100) / 100
      : null;

  return {
    _id: raw._id,
    title: raw.title,
    slug: raw.slug,
    releaseYear: raw.releaseYear,
    genre: raw.genre,
    runtimeMinutes: raw.runtimeMinutes,
    director: raw.director ?? null,
    synopsis: raw.synopsis,
    stillImage: raw.stillImage ?? null,
    stillUrl: resolveFilmImageUrl(raw.stillImage),
    stillAlt: raw.stillImage?.alt || `Still from ${raw.title}`,
    isEditorsPick: Boolean(raw.isEditorsPick),
    cardActionLabel: raw.cardActionLabel ?? null,
    averageRating,
    reviewCount: scored.length,
    reviews: normalizedReviews,
  };
}

const FILM_PROJECTION = `{
  _id,
  title,
  "slug": slug.current,
  releaseYear,
  genre,
  runtimeMinutes,
  director,
  synopsis,
  stillImage {
    ...,
    asset->{
      _id,
      url
    }
  },
  isEditorsPick,
  cardActionLabel,
  "reviews": *[_type == "review" && film._ref == ^._id] | order(publishedAt desc) {
    _id,
    reviewerName,
    headline,
    overallScore,
    storyScore,
    performancesScore,
    visualsScore,
    body,
    spoilers,
    publishedAt
  }
}`;

const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings"][0]{
  siteTitle,
  navLinks[]{
    label,
    href
  }
}`;

const ALL_FILMS_QUERY = groq`*[_type == "film"] | order(releaseYear desc, title asc) ${FILM_PROJECTION}`;

const FILM_BY_SLUG_QUERY = groq`*[_type == "film" && slug.current == $slug][0] ${FILM_PROJECTION}`;

const PAGE_BY_SLUG_QUERY = groq`*[_type == "page" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  blocks[]{
    _key,
    _type,
    _type == "featuredFilmBlock" => {
      eyebrow,
      ctaLabel,
      customSynopsis,
      film-> ${FILM_PROJECTION}
    },
    _type == "filmDirectoryBlock" => {
      heading,
      layout,
      showFilters,
      defaultSort,
      itemsPerPage,
      sliderCaptionDesktop,
      sliderCaptionMobile,
      autoPlayIntervalMs,
      highlightFirstCard,
      filmSelectionMode,
      selectedFilms[]-> ${FILM_PROJECTION}
    },
    _type == "editorialNoteBlock" => {
      eyebrow,
      heading,
      body
    }
  }
}`;

export async function getSiteSettings(): Promise<SiteSettingsData> {
  if (!client) {
    return DEFAULT_SETTINGS;
  }
  try {
    const data = await client.fetch<SiteSettingsData | null>(
      SITE_SETTINGS_QUERY,
      {},
      { cache: 'no-store' },
    );
    if (!data) {
      return DEFAULT_SETTINGS;
    }
    return {
      siteTitle: data.siteTitle || DEFAULT_SETTINGS.siteTitle,
      navLinks: data.navLinks?.length ? data.navLinks : DEFAULT_SETTINGS.navLinks,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getAllFilmsWithRatings(): Promise<FilmItem[]> {
  if (!client) {
    return [];
  }
  const rawFilms = await client.fetch<RawFilm[]>(
    ALL_FILMS_QUERY,
    {},
    { cache: 'no-store' },
  );
  return (rawFilms ?? []).map(normalizeFilm);
}

export async function getFilmBySlugWithReviews(slug: string): Promise<FilmItem | null> {
  if (!client) {
    return null;
  }
  const raw = await client.fetch<RawFilm | null>(
    FILM_BY_SLUG_QUERY,
    { slug },
    { cache: 'no-store' },
  );
  if (!raw) {
    return null;
  }
  return normalizeFilm(raw);
}

interface RawPageResponse {
  _id: string;
  title: string;
  slug: string;
  blocks?: Array<
    | {
        _key: string;
        _type: 'featuredFilmBlock';
        eyebrow?: string;
        ctaLabel?: string;
        customSynopsis?: string | null;
        film?: RawFilm | null;
      }
    | {
        _key: string;
        _type: 'filmDirectoryBlock';
        heading?: string;
        layout?: 'grid' | 'slider' | 'list';
        showFilters?: boolean;
        defaultSort?: 'highest-rated' | 'newest' | 'oldest' | 'title-asc';
        itemsPerPage?: number;
        sliderCaptionDesktop?: string;
        sliderCaptionMobile?: string;
        autoPlayIntervalMs?: number;
        highlightFirstCard?: boolean;
        filmSelectionMode?: 'all' | 'manual';
        selectedFilms?: RawFilm[] | null;
      }
    | {
        _key: string;
        _type: 'editorialNoteBlock';
        eyebrow?: string;
        heading: string;
        body?: ReviewItem['body'];
      }
  >;
}

export async function getPageBySlug(slug: string): Promise<PageData | null> {
  if (!client) {
    return null;
  }
  const raw = await client.fetch<RawPageResponse | null>(
    PAGE_BY_SLUG_QUERY,
    { slug },
    { cache: 'no-store' },
  );
  if (!raw) {
    return null;
  }

  const blocks: PageBlock[] = (raw.blocks ?? []).map((block) => {
    if (block._type === 'featuredFilmBlock') {
      return {
        _key: block._key,
        _type: 'featuredFilmBlock',
        eyebrow: block.eyebrow || 'EDITOR’S PICK',
        ctaLabel: block.ctaLabel || 'Read reviews',
        customSynopsis: block.customSynopsis ?? null,
        film: block.film ? normalizeFilm(block.film) : null,
      };
    }
    if (block._type === 'filmDirectoryBlock') {
      return {
        _key: block._key,
        _type: 'filmDirectoryBlock',
        heading: block.heading || 'Discover films',
        layout: block.layout || 'grid',
        showFilters: block.showFilters ?? true,
        defaultSort: block.defaultSort || 'highest-rated',
        itemsPerPage: block.itemsPerPage || 6,
        sliderCaptionDesktop: block.sliderCaptionDesktop || 'Auto-looping reel · Hover to pause',
        sliderCaptionMobile: block.sliderCaptionMobile || 'Auto-looping reel · Use arrows to step',
        autoPlayIntervalMs: block.autoPlayIntervalMs || 4000,
        highlightFirstCard: block.highlightFirstCard ?? true,
        filmSelectionMode: block.filmSelectionMode || 'all',
        selectedFilms: (block.selectedFilms ?? []).filter(Boolean).map(normalizeFilm),
      };
    }
    return {
      _key: block._key,
      _type: 'editorialNoteBlock',
      eyebrow: block.eyebrow,
      heading: block.heading,
      body: block.body,
    };
  });

  return {
    _id: raw._id,
    title: raw.title,
    slug: raw.slug,
    blocks,
  };
}
