'use client';

import { useEffect, useMemo, useState } from 'react';
import type {
  DirectoryLayout,
  FilmDirectoryBlockData,
  FilmItem,
  SortOption,
} from '@/sanity/lib/types';
import TicketCard from '../TicketCard';
import StarRating from '../StarRating';
import Link from 'next/link';

interface FilmDirectorySectionProps {
  data: FilmDirectoryBlockData;
  allFilms: FilmItem[];
  overrideLayout?: DirectoryLayout;
}

export default function FilmDirectorySection({
  data,
  allFilms,
  overrideLayout,
}: FilmDirectorySectionProps) {
  const layout: DirectoryLayout = overrideLayout || data.layout || 'grid';
  const showFilters = data.showFilters ?? true;
  const itemsPerPage = data.itemsPerPage || 6;
  const highlightFirstCard = data.highlightFirstCard ?? true;
  const autoPlayIntervalMs = data.autoPlayIntervalMs || 4000;

  const sourceFilms = useMemo(() => {
    if (data.filmSelectionMode === 'manual' && data.selectedFilms?.length) {
      return data.selectedFilms;
    }
    return allFilms;
  }, [allFilms, data.filmSelectionMode, data.selectedFilms]);

  const genres = useMemo(() => {
    const unique = Array.from(
      new Set(sourceFilms.map((f) => f.genre).filter(Boolean)),
    );
    return unique.sort((a, b) => a.localeCompare(b));
  }, [sourceFilms]);

  const years = useMemo(() => {
    const unique = Array.from(
      new Set(
        sourceFilms
          .map((f) => f.releaseYear)
          .filter((y): y is number => typeof y === 'number'),
      ),
    );
    return unique.sort((a, b) => b - a);
  }, [sourceFilms]);

  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>(
    data.defaultSort || 'highest-rated',
  );
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hoveredGridId, setHoveredGridId] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [isSliderPaused, setIsSliderPaused] = useState<boolean>(false);

  const filteredFilms = useMemo(() => {
    const filtered = sourceFilms.filter((film) => {
      if (selectedGenre !== 'all' && film.genre !== selectedGenre) {
        return false;
      }
      if (selectedYear !== 'all' && String(film.releaseYear) !== selectedYear) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return b.releaseYear - a.releaseYear || a.title.localeCompare(b.title);
        case 'oldest':
          return a.releaseYear - b.releaseYear || a.title.localeCompare(b.title);
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'highest-rated':
        default: {
          const scoreA = a.averageRating ?? -1;
          const scoreB = b.averageRating ?? -1;
          if (scoreB !== scoreA) {
            return scoreB - scoreA;
          }
          return b.releaseYear - a.releaseYear || a.title.localeCompare(b.title);
        }
      }
    });

    return sorted;
  }, [sourceFilms, selectedGenre, selectedYear, sortBy]);

  // Pagination math (Grid view)
  const totalFilms = filteredFilms.length;
  const totalPages = Math.max(1, Math.ceil(totalFilms / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * itemsPerPage;
  const paginatedFilms = filteredFilms.slice(
    startIndex,
    startIndex + itemsPerPage,
  );
  const rangeStart = totalFilms === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + itemsPerPage, totalFilms);

  // Slider math
  const sliderFilms = filteredFilms;
  const slideCount = sliderFilms.length;
  const safeSlide = slideCount > 0 ? activeSlide % slideCount : 0;

  useEffect(() => {
    if (layout !== 'slider' || isSliderPaused || slideCount <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, autoPlayIntervalMs);

    return () => window.clearInterval(timer);
  }, [layout, isSliderPaused, slideCount, autoPlayIntervalMs]);

  const handleGenreChange = (value: string) => {
    setSelectedGenre(value);
    setCurrentPage(1);
    setActiveSlide(0);
  };

  const handleYearChange = (value: string) => {
    setSelectedYear(value);
    setCurrentPage(1);
    setActiveSlide(0);
  };

  const handleSortChange = (value: SortOption) => {
    setSortBy(value);
    setCurrentPage(1);
    setActiveSlide(0);
  };

  const handleResetFilters = () => {
    setSelectedGenre('all');
    setSelectedYear('all');
    setSortBy(data.defaultSort || 'highest-rated');
    setCurrentPage(1);
    setActiveSlide(0);
  };

  const handlePrevSlide = () => {
    if (slideCount <= 1) return;
    setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNextSlide = () => {
    if (slideCount <= 1) return;
    setActiveSlide((prev) => (prev + 1) % slideCount);
  };

  const indicatorCount = Math.min(slideCount, 6);

  return (
    <section className="flex w-full flex-col gap-[24px]">
      {/* Section Header + Filters */}
      <div className="flex w-full flex-col gap-[24px] md:flex-row md:flex-wrap md:items-end md:justify-between">
        <div className="flex flex-col gap-[4px]">
          <h2 className="font-serif text-[28px] font-normal leading-[34px] text-[#24211f] md:text-[36px] md:leading-[42px]">
            {data.heading || 'Discover films'}
          </h2>
          {layout === 'slider' && (
            <>
              <p className="hidden font-sans text-[12px] font-medium leading-[16px] tracking-[0.2px] text-[#554d46] md:block">
                {data.sliderCaptionDesktop || 'Auto-looping reel · Hover to pause'}
              </p>
              <p className="font-sans text-[12px] font-medium leading-[16px] tracking-[0.2px] text-[#554d46] md:hidden">
                {data.sliderCaptionMobile ||
                  'Auto-looping reel · Use arrows to step'}
              </p>
            </>
          )}
        </div>

        {showFilters && (
          <div className="grid grid-cols-2 gap-[8px] md:flex md:items-end md:gap-[16px]">
            <label className="flex flex-col gap-[4px] md:min-w-[160px]">
              <span className="font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#554d46]">
                Genre
              </span>
              <div className="relative">
                <select
                  aria-label="Genre"
                  value={selectedGenre}
                  onChange={(e) => handleGenreChange(e.target.value)}
                  className="min-h-[44px] w-full cursor-pointer appearance-none rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] py-[11px] pl-[17px] pr-[40px] font-sans text-[14px] font-normal leading-[20px] text-[#24211f] transition-colors focus:border-[#a33c32] focus:outline-none"
                >
                  <option value="all">All genres</option>
                  {genres.map((genre) => (
                    <option key={genre} value={genre}>
                      {genre}
                    </option>
                  ))}
                </select>
                <img
                  src="/icons/chevron-down.svg"
                  alt=""
                  width={21}
                  height={21}
                  className="pointer-events-none absolute right-[12px] top-1/2 size-[21px] -translate-y-1/2"
                />
              </div>
            </label>

            <label className="flex flex-col gap-[4px] md:min-w-[160px]">
              <span className="font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#554d46]">
                Release year
              </span>
              <div className="relative">
                <select
                  aria-label="Release year"
                  value={selectedYear}
                  onChange={(e) => handleYearChange(e.target.value)}
                  className="min-h-[44px] w-full cursor-pointer appearance-none rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] py-[11px] pl-[17px] pr-[40px] font-sans text-[14px] font-normal leading-[20px] text-[#24211f] transition-colors focus:border-[#a33c32] focus:outline-none"
                >
                  <option value="all">All years</option>
                  {years.map((year) => (
                    <option key={year} value={String(year)}>
                      {year}
                    </option>
                  ))}
                </select>
                <img
                  src="/icons/chevron-down.svg"
                  alt=""
                  width={21}
                  height={21}
                  className="pointer-events-none absolute right-[12px] top-1/2 size-[21px] -translate-y-1/2"
                />
              </div>
            </label>

            <label className="col-span-2 flex flex-col gap-[4px] md:col-span-1 md:min-w-[160px]">
              <span className="font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#554d46]">
                Sort
              </span>
              <div className="relative">
                <select
                  aria-label="Sort"
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value as SortOption)}
                  className="min-h-[44px] w-full cursor-pointer appearance-none rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] py-[11px] pl-[17px] pr-[40px] font-sans text-[14px] font-normal leading-[20px] text-[#24211f] transition-colors focus:border-[#a33c32] focus:outline-none"
                >
                  <option value="highest-rated">Highest rated</option>
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="title-asc">Title A–Z</option>
                </select>
                <img
                  src="/icons/chevron-down.svg"
                  alt=""
                  width={21}
                  height={21}
                  className="pointer-events-none absolute right-[12px] top-1/2 size-[21px] -translate-y-1/2"
                />
              </div>
            </label>
          </div>
        )}
      </div>

      {/* Empty state */}
      {totalFilms === 0 ? (
        <div className="flex flex-col items-start gap-[16px] rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] p-[32px]">
          <p className="font-serif text-[26px] leading-[32px] text-[#24211f]">
            No films match those filters.
          </p>
          <p className="font-sans text-[15px] leading-[24px] text-[#554d46]">
            Try clearing the genre or release year filter to view the full catalog.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="min-h-[44px] cursor-pointer rounded-[4px] border border-[#c9beb0] bg-[#f7f4ed] px-[17px] py-[10px] font-sans text-[14px] font-medium leading-[20px] text-[#24211f] transition-colors hover:border-[#a33c32] hover:text-[#a33c32]"
          >
            Reset filters
          </button>
        </div>
      ) : layout === 'grid' ? (
        /* GRID CARDS VIEW */
        <>
          <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3">
            {paginatedFilms.map((film, idx) => {
              const isHighlighted = hoveredGridId
                ? hoveredGridId === film._id
                : highlightFirstCard && safePage === 1 && idx === 0;

              return (
                <div
                  key={film._id}
                  onMouseEnter={() => setHoveredGridId(film._id)}
                  onMouseLeave={() => setHoveredGridId(null)}
                >
                  <TicketCard film={film} active={isHighlighted} />
                </div>
              );
            })}
          </div>

          {/* Grid Pagination */}
          <nav
            aria-label="Film directory pagination"
            className="flex flex-col gap-[16px] border-t border-[#c9beb0] pt-[17px] md:flex-row md:items-center md:justify-between md:pt-[25px]"
          >
            <p className="font-sans text-[14px] font-normal leading-[20px] text-[#554d46]">
              Showing {rangeStart}–{rangeEnd} of {totalFilms} films
            </p>

            <div className="flex items-center justify-between gap-[4px] md:justify-end">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage <= 1}
                aria-label="Previous page"
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-[4px] rounded-[4px] border border-[#c9beb0] p-[12px] font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] transition-colors md:px-[17px] ${
                  safePage <= 1
                    ? 'cursor-not-allowed bg-[#efeae0] text-[#554d46] opacity-75'
                    : 'cursor-pointer bg-[#fffcf6] text-[#24211f] hover:border-[#24211f]'
                }`}
              >
                <img
                  src="/icons/arrow-left.svg"
                  alt=""
                  width={14}
                  height={14}
                  className="size-[14px]"
                />
                <span className="hidden md:inline">Previous</span>
              </button>

              <div className="flex items-center gap-[4px]">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pageNum) => {
                    const isCurrent = pageNum === safePage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => setCurrentPage(pageNum)}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[4px] border px-[16px] py-[12px] font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] transition-colors ${
                          isCurrent
                            ? 'border-[#a33c32] bg-[#a33c32] text-[#fffcf6]'
                            : 'border-[#c9beb0] bg-[#fffcf6] text-[#24211f] hover:border-[#24211f]'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  },
                )}
              </div>

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage >= totalPages}
                aria-label="Next page"
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-[4px] rounded-[4px] border border-[#c9beb0] p-[12px] font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] transition-colors md:px-[17px] ${
                  safePage >= totalPages
                    ? 'cursor-not-allowed bg-[#efeae0] text-[#554d46] opacity-75'
                    : 'cursor-pointer bg-[#fffcf6] text-[#24211f] hover:border-[#24211f]'
                }`}
              >
                <span className="hidden md:inline">Next</span>
                <img
                  src="/icons/arrow-right.svg"
                  alt=""
                  width={14}
                  height={14}
                  className="size-[14px]"
                />
              </button>
            </div>
          </nav>
        </>
      ) : layout === 'slider' ? (
        /* AUTO-LOOP SLIDER CARDS VIEW */
        <div
          className="flex w-full flex-col gap-[16px] border-y border-[#c9beb0] py-[17px] md:py-[25px]"
          onMouseEnter={() => setIsSliderPaused(true)}
          onMouseLeave={() => setIsSliderPaused(false)}
          onFocus={() => setIsSliderPaused(true)}
          onBlur={() => setIsSliderPaused(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              handlePrevSlide();
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              handleNextSlide();
            }
          }}
        >
          <div className="flex w-full items-center gap-[16px]">
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous film"
              className="hidden size-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] transition-colors hover:border-[#24211f] md:flex"
            >
              <img
                src="/icons/slider-prev.svg"
                alt=""
                width={17}
                height={17}
                className="size-[17px]"
              />
            </button>

            <div className="min-w-0 flex-1 overflow-hidden">
              <div
                className="flex gap-[16px] transition-transform duration-500 ease-out [--slide-step:276px] md:gap-[24px] md:[--slide-step:364px]"
                style={{
                  transform: `translateX(calc(${safeSlide} * -1 * var(--slide-step)))`,
                }}
              >
                {sliderFilms.map((film, idx) => (
                  <div
                    key={film._id}
                    className="w-[260px] shrink-0 md:w-[340px]"
                  >
                    <TicketCard
                      film={film}
                      active={highlightFirstCard && idx === safeSlide}
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next film"
              className="hidden size-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] transition-colors hover:border-[#24211f] md:flex"
            >
              <img
                src="/icons/slider-next.svg"
                alt=""
                width={17}
                height={17}
                className="size-[17px]"
              />
            </button>
          </div>

          {/* Slider Indicators & Mobile Arrows */}
          <div className="flex items-center justify-between md:px-[60px]">
            <div className="flex items-center gap-[4px]" role="tablist" aria-label="Slide indicators">
              {Array.from({ length: indicatorCount }, (_, idx) => {
                const isActiveDot =
                  slideCount <= indicatorCount
                    ? idx === safeSlide
                    : idx === safeSlide % indicatorCount;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-[4px] cursor-pointer rounded-[2px] transition-all ${
                      isActiveDot
                        ? 'w-[24px] bg-[#a33c32]'
                        : 'w-[8px] bg-[#c9beb0] hover:bg-[#554d46]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-[4px] md:hidden">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous film"
                className="flex size-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#c9beb0] bg-[#fffcf6]"
              >
                <img
                  src="/icons/slider-prev.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="size-[17px]"
                />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next film"
                className="flex size-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#c9beb0] bg-[#fffcf6]"
              >
                <img
                  src="/icons/slider-next.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="size-[17px]"
                />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* EDITORIAL LIST VIEW */
        <ul className="w-full divide-y divide-[#c9beb0] border-y border-[#c9beb0]">
          {filteredFilms.map((film) => (
            <li key={film._id}>
              <Link
                href={`/films/${film.slug}`}
                className="group flex min-h-[44px] items-center justify-between gap-[16px] py-[16px] transition-colors hover:bg-[#efeae0]/60 md:-mx-[8px] md:rounded-[4px] md:px-[8px]"
              >
                <div className="flex min-w-0 items-center gap-[16px] md:gap-[24px]">
                  <div className="h-[44px] w-[64px] shrink-0 overflow-hidden border border-[#c9beb0] bg-[#efeae0] md:h-[56px] md:w-[88px]">
                    <img
                      src={film.stillUrl}
                      alt={film.stillAlt}
                      className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col gap-[4px]">
                    <span className="font-sans text-[18px] font-medium leading-[26px] text-[#24211f] group-hover:text-[#a33c32] md:font-serif md:text-[26px] md:font-normal md:leading-[32px]">
                      {film.title}
                    </span>
                    <span className="font-sans text-[14px] font-normal leading-[20px] text-[#554d46]">
                      {film.releaseYear} · {film.genre}
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  {film.averageRating !== null ? (
                    <>
                      <div className="hidden md:block">
                        <StarRating rating={film.averageRating} size={16} gap={4} />
                      </div>
                      <div className="md:hidden">
                        <StarRating rating={film.averageRating} size={14} gap={4} />
                      </div>
                    </>
                  ) : (
                    <span className="font-sans text-[14px] font-normal leading-[20px] text-[#554d46]">
                      Unrated
                    </span>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
