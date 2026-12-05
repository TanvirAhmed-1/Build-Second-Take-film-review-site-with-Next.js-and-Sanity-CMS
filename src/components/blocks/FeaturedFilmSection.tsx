import Link from 'next/link';
import type { FeaturedFilmBlockData } from '@/sanity/lib/types';
import StarRating from '../StarRating';

interface FeaturedFilmSectionProps {
  data: FeaturedFilmBlockData;
}

export default function FeaturedFilmSection({ data }: FeaturedFilmSectionProps) {
  const film = data.film;
  if (!film) return null;

  const synopsis = data.customSynopsis || film.synopsis;
  const ctaLabel = data.ctaLabel || 'Read reviews';
  const eyebrow = data.eyebrow || 'EDITOR’S PICK';

  return (
    <section className="w-full border-b border-[#c9beb0] pb-[33px] md:pb-[49px]">
      <div className="grid grid-cols-1 gap-y-[24px] md:grid-cols-12 md:gap-x-[48px] md:gap-y-[16px]">
        {/* Header & metadata (row 1 left on desktop, top on mobile) */}
        <div className="flex flex-col items-start gap-[8px] md:col-span-5 md:col-start-1 md:row-start-1 md:gap-[16px] md:self-end">
          <p className="font-sans text-[13px] font-medium uppercase leading-[18px] tracking-[0.65px] text-[#a33c32]">
            {eyebrow}
          </p>

          <h1 className="font-serif text-[32px] font-normal leading-[36px] tracking-[-0.25px] text-[#24211f] md:text-[64px] md:leading-[68px] md:tracking-[-0.5px]">
            {film.title}
          </h1>

          <div className="flex flex-wrap items-center gap-[8px] md:gap-[16px]">
            <span className="font-sans text-[14px] font-normal leading-[20px] text-[#554d46]">
              {film.releaseYear} · {film.genre} · {film.runtimeMinutes} min
            </span>
            <span
              className="font-sans text-[16px] font-normal leading-[24px] text-[#c9beb0]"
              aria-hidden="true"
            >
              |
            </span>
            {film.averageRating !== null ? (
              <StarRating rating={film.averageRating} size={16} gap={4} />
            ) : (
              <span className="font-sans text-[14px] leading-[20px] text-[#554d46]">
                Unrated
              </span>
            )}
          </div>
        </div>

        {/* Framed 16:10 film still (middle on mobile, right 7 cols spanning 2 rows on desktop) */}
        <figure className="border border-[#c9beb0] bg-[#efeae0] p-px md:col-span-7 md:col-start-6 md:row-span-2 md:row-start-1 md:self-center">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <img
              src={film.stillUrl}
              alt={film.stillAlt}
              className="size-full object-cover"
            />
          </div>
        </figure>

        {/* Synopsis & CTA (bottom on mobile, row 2 left on desktop) */}
        <div className="flex flex-col items-start gap-[24px] md:col-span-5 md:col-start-1 md:row-start-2 md:self-start">
          <p className="max-w-[412px] font-sans text-[15px] font-normal leading-[24px] text-[#24211f] md:text-[17px] md:leading-[27px]">
            {synopsis}
          </p>

          <Link
            href={`/films/${film.slug}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] border border-[#a33c32] bg-[#a33c32] px-[25px] py-[12px] font-sans text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#fffcf6] transition-colors hover:bg-[#8d332a] md:w-auto"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
