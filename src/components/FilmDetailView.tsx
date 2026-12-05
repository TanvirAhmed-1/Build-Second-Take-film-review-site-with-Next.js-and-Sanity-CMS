import Link from 'next/link';
import { PortableText } from '@portabletext/react';
import type { FilmItem } from '@/sanity/lib/types';
import StarRating from './StarRating';
import SpoilerToggle from './SpoilerToggle';

interface FilmDetailViewProps {
  film: FilmItem;
}

export default function FilmDetailView({ film }: FilmDetailViewProps) {
  const reviews = film.reviews ?? [];

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-[32px] px-[24px] py-[32px] md:gap-[48px] md:p-[48px]">
      {/* Back to films link */}
      <div className="w-full">
        <Link
          href="/films"
          className="inline-flex min-h-[44px] items-center gap-[8px] rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] px-[17px] py-[12px] font-sans text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#24211f] transition-colors hover:border-[#24211f]"
        >
          <img
            src="/icons/arrow-left.svg"
            alt=""
            width={15}
            height={15}
            className="size-[15px]"
          />
          <span>Back to films</span>
        </Link>
      </div>

      {/* Movie Header & Still */}
      <section className="grid w-full grid-cols-1 gap-y-[16px] md:grid-cols-12 md:gap-x-[48px] md:gap-y-[16px]">
        <div className="flex flex-col gap-[16px] md:col-span-5 md:col-start-1 md:row-start-1">
          <h1 className="font-serif text-[32px] font-normal leading-[36px] tracking-[-0.25px] text-[#24211f] md:text-[64px] md:leading-[68px] md:tracking-[-0.5px]">
            {film.title}
          </h1>
          <p className="font-sans text-[14px] font-normal leading-[20px] text-[#554d46]">
            {film.releaseYear} · {film.genre} · {film.runtimeMinutes} min
            {film.director ? ` · Dir. ${film.director}` : ''}
          </p>
        </div>

        <figure className="border border-[#c9beb0] bg-[#efeae0] p-px md:col-span-7 md:col-start-6 md:row-span-2 md:row-start-1 md:self-start">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <img
              src={film.stillUrl}
              alt={film.stillAlt}
              className="size-full object-cover"
            />
          </div>
        </figure>

        <div className="md:col-span-5 md:col-start-1 md:row-start-2">
          <p className="font-sans text-[15px] font-normal leading-[24px] text-[#24211f] md:text-[17px] md:leading-[27px]">
            {film.synopsis}
          </p>
        </div>
      </section>

      {/* Reviews Panel */}
      <section className="flex w-full flex-col gap-[24px] rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] p-[25px] md:gap-0 md:p-[49px]">
        <div className="w-full border-b border-[#c9beb0] pb-[17px] md:pb-[25px]">
          <h2 className="font-serif text-[28px] font-normal leading-[34px] text-[#24211f] md:text-[36px] md:leading-[42px]">
            Reviews
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-12 md:gap-[48px] md:pt-[32px]">
          {/* Aggregate Rating Column */}
          <div className="flex flex-col gap-[8px] border-b border-[#c9beb0] pb-[25px] md:col-span-4 md:self-start md:border-b-0 md:border-r md:pb-0 md:pr-[25px]">
            {film.averageRating !== null ? (
              <>
                <StarRating rating={film.averageRating} size={24} gap={4} />
                <p className="font-sans text-[14px] font-normal leading-[20px] text-[#554d46]">
                  Based on {film.reviewCount} scored{' '}
                  {film.reviewCount === 1 ? 'review' : 'reviews'}
                </p>
              </>
            ) : (
              <>
                <p className="font-serif text-[26px] leading-[32px] text-[#24211f]">
                  Unrated
                </p>
                <p className="font-sans text-[14px] font-normal leading-[20px] text-[#554d46]">
                  No scored reviews published yet
                </p>
              </>
            )}
          </div>

          {/* Published Reviews Column */}
          <div className="flex flex-col divide-y divide-[#c9beb0] md:col-span-8">
            {reviews.length === 0 ? (
              <p className="font-sans text-[15px] leading-[24px] text-[#554d46] md:text-[17px] md:leading-[27px]">
                Screening notes are on the way. Add a review for{' '}
                <span className="font-medium text-[#24211f]">{film.title}</span>{' '}
                in Sanity Studio to publish it here.
              </p>
            ) : (
              reviews.map((review, idx) => (
                <article
                  key={review._id}
                  className={`flex flex-col gap-[16px] md:gap-[24px] ${
                    idx > 0 ? 'pt-[24px] md:pt-[32px]' : ''
                  } ${idx < reviews.length - 1 ? 'pb-[24px] md:pb-[32px]' : ''}`}
                >
                  <div className="flex flex-col gap-[4px]">
                    <p className="font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#a33c32]">
                      {review.reviewerName}
                    </p>
                    <h3 className="font-serif text-[26px] font-normal leading-[32px] text-[#24211f]">
                      {review.headline}
                    </h3>
                  </div>

                  {/* Criterion Scores */}
                  {(typeof review.storyScore === 'number' ||
                    typeof review.performancesScore === 'number' ||
                    typeof review.visualsScore === 'number') && (
                    <dl className="flex flex-col gap-[8px] border-y border-[#c9beb0] py-[17px] md:flex-row md:flex-wrap md:items-center md:gap-x-[32px] md:gap-y-[12px]">
                      {typeof review.storyScore === 'number' && (
                        <div className="flex items-center gap-[8px]">
                          <dt className="font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#554d46]">
                            Story
                          </dt>
                          <dd className="flex items-center">
                            <StarRating
                              rating={review.storyScore}
                              size={14}
                              gap={4}
                            />
                          </dd>
                        </div>
                      )}
                      {typeof review.performancesScore === 'number' && (
                        <div className="flex items-center gap-[8px]">
                          <dt className="font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#554d46]">
                            Performances
                          </dt>
                          <dd className="flex items-center">
                            <StarRating
                              rating={review.performancesScore}
                              size={14}
                              gap={4}
                            />
                          </dd>
                        </div>
                      )}
                      {typeof review.visualsScore === 'number' && (
                        <div className="flex items-center gap-[8px]">
                          <dt className="font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#554d46]">
                            Visuals
                          </dt>
                          <dd className="flex items-center">
                            <StarRating
                              rating={review.visualsScore}
                              size={14}
                              gap={4}
                            />
                          </dd>
                        </div>
                      )}
                    </dl>
                  )}

                  {/* Body copy */}
                  <div className="max-w-[732px] space-y-[14px] font-sans text-[15px] font-normal leading-[24px] text-[#24211f] md:text-[17px] md:leading-[27px]">
                    <PortableText value={review.body} />
                  </div>

                  {/* Spoiler Toggle */}
                  {review.spoilers && review.spoilers.length > 0 && (
                    <SpoilerToggle spoilers={review.spoilers} />
                  )}
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
