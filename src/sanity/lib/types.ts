import type { PortableTextBlock } from '@portabletext/types';

export interface SanityImageValue {
  _type?: 'image';
  alt?: string;
  asset?: {
    _ref?: string;
    _id?: string;
    url?: string;
  };
}

export interface ReviewItem {
  _id: string;
  reviewerName: string;
  headline: string;
  overallScore?: number | null;
  storyScore?: number | null;
  performancesScore?: number | null;
  visualsScore?: number | null;
  computedScore: number | null;
  body: PortableTextBlock[];
  spoilers?: PortableTextBlock[] | null;
  publishedAt?: string | null;
}

export interface FilmItem {
  _id: string;
  title: string;
  slug: string;
  releaseYear: number;
  genre: string;
  runtimeMinutes: number;
  director?: string | null;
  synopsis: string;
  stillImage?: SanityImageValue | null;
  stillUrl: string;
  stillAlt: string;
  isEditorsPick?: boolean;
  cardActionLabel?: string | null;
  averageRating: number | null;
  reviewCount: number;
  reviews?: ReviewItem[];
}

export interface FeaturedFilmBlockData {
  _key: string;
  _type: 'featuredFilmBlock';
  eyebrow?: string;
  ctaLabel?: string;
  customSynopsis?: string | null;
  film: FilmItem | null;
}

export type DirectoryLayout = 'grid' | 'slider' | 'list';
export type SortOption = 'highest-rated' | 'newest' | 'oldest' | 'title-asc';

export interface FilmDirectoryBlockData {
  _key: string;
  _type: 'filmDirectoryBlock';
  heading: string;
  layout: DirectoryLayout;
  showFilters?: boolean;
  defaultSort?: SortOption;
  itemsPerPage?: number;
  sliderCaptionDesktop?: string;
  sliderCaptionMobile?: string;
  autoPlayIntervalMs?: number;
  highlightFirstCard?: boolean;
  filmSelectionMode?: 'all' | 'manual';
  selectedFilms?: FilmItem[];
}

export interface EditorialNoteBlockData {
  _key: string;
  _type: 'editorialNoteBlock';
  eyebrow?: string;
  heading: string;
  body?: PortableTextBlock[];
}

export type PageBlock =
  | FeaturedFilmBlockData
  | FilmDirectoryBlockData
  | EditorialNoteBlockData;

export interface PageData {
  _id: string;
  title: string;
  slug: string;
  blocks: PageBlock[];
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SiteSettingsData {
  siteTitle: string;
  navLinks: NavLinkItem[];
}
