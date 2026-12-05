import Link from 'next/link';
import type { FilmItem } from '@/sanity/lib/types';
import StarRating from './StarRating';

interface TicketCardProps {
  film: FilmItem;
  active?: boolean;
  className?: string;
}

export default function TicketCard({
  film,
  active = false,
  className = '',
}: TicketCardProps) {
  const actionText =
    film.cardActionLabel || (active ? 'Read review' : 'View note');

  return (
    <Link
      href={`/films/${film.slug}`}
      className={`group flex w-full flex-col gap-[4px] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a33c32] ${
        active ? 'ticket-active' : ''
      } ${className}`}
    >
      {/* Top chamfered ticket body */}
      <div className="ticket-border-top ticket-top-shape w-full">
        <div className="ticket-inner-top ticket-top-shape flex flex-col gap-[16px] p-[16px]">
          <div className="flex w-full items-start justify-between gap-[8px]">
            <h3
              className={`min-w-0 font-serif text-[26px] font-normal leading-[32px] ${
                active ? 'text-[#fffcf6]' : 'text-[#24211f]'
              }`}
            >
              {film.title}
            </h3>
            <div className="flex shrink-0 items-center pt-[9px]">
              {film.averageRating !== null ? (
                <StarRating
                  rating={film.averageRating}
                  size={14}
                  variant={active ? 'cream' : 'default'}
                  gap={2}
                />
              ) : (
                <span
                  className={`font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] whitespace-nowrap ${
                    active ? 'text-[#fffcf6]' : 'text-[#554d46]'
                  }`}
                >
                  Unrated
                </span>
              )}
            </div>
          </div>

          <div
            className={`w-full border p-[9px] ${
              active
                ? 'border-[rgba(255,252,246,0.3)] bg-[rgba(100,13,10,0.2)]'
                : 'border-[#c9beb0] bg-[#efeae0]'
            }`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={film.stillUrl}
                alt={film.stillAlt}
                className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom chamfered ticket stub */}
      <div className="ticket-border-stub ticket-stub-shape w-full">
        <div className="ticket-inner-stub ticket-stub-shape flex items-center justify-between p-[16px]">
          <div className="flex flex-col gap-[4px]">
            <p
              className={`font-sans text-[14px] font-normal leading-[20px] ${
                active ? 'text-[#fffcf6]' : 'text-[#554d46]'
              }`}
            >
              {active
                ? `${film.releaseYear} · ${film.genre} · ${film.runtimeMinutes} min`
                : `${film.releaseYear} · ${film.genre}`}
            </p>
            <span
              className={`font-sans text-[13px] font-medium leading-[18px] tracking-[0.1px] ${
                active
                  ? 'text-[#fffcf6] underline decoration-1 underline-offset-2'
                  : 'text-[#24211f] group-hover:underline'
              }`}
            >
              {actionText}
            </span>
          </div>

          <div className="flex shrink-0 flex-col gap-[4px] pr-[4px]" aria-hidden="true">
            <span
              className={`size-[4px] rounded-full ${
                active ? 'bg-[rgba(255,252,246,0.7)]' : 'bg-[#c9beb0]'
              }`}
            />
            <span
              className={`size-[4px] rounded-full ${
                active ? 'bg-[rgba(255,252,246,0.7)]' : 'bg-[#c9beb0]'
              }`}
            />
            <span
              className={`size-[4px] rounded-full ${
                active ? 'bg-[rgba(255,252,246,0.7)]' : 'bg-[#c9beb0]'
              }`}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
