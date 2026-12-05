interface StarRatingProps {
  rating: number;
  size?: 14 | 16 | 24;
  variant?: 'default' | 'cream';
  gap?: 2 | 4;
}

export default function StarRating({
  rating,
  size = 16,
  variant = 'default',
  gap = 4,
}: StarRatingProps) {
  const clamped = Math.max(0, Math.min(5, rating));
  const emptySrc =
    variant === 'cream' && size === 14
      ? '/icons/star-empty-cream-14.svg'
      : `/icons/star-empty-${size}.svg`;
  const filledSrc =
    variant === 'cream' && size === 14
      ? '/icons/star-filled-cream-14.svg'
      : `/icons/star-filled-${size}.svg`;

  const roundedLabel = Number.isInteger(clamped)
    ? clamped.toString()
    : clamped.toFixed(2).replace(/\.?0+$/, '');

  return (
    <div
      role="img"
      aria-label={`Rated ${roundedLabel} out of 5 stars`}
      className="flex shrink-0 items-center"
      style={{ gap: `${gap}px` }}
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const fillRatio = Math.max(0, Math.min(1, clamped - index));
        const fillPercent = Math.round(fillRatio * 1000) / 10;

        return (
          <span
            key={index}
            className="relative block shrink-0"
            style={{ width: size, height: size }}
          >
            <img
              src={emptySrc}
              alt=""
              width={size}
              height={size}
              className="block size-full"
            />
            {fillPercent > 0 && (
              <span
                className="absolute inset-y-0 left-0 block overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <span
                  className="block shrink-0"
                  style={{ width: size, height: size }}
                >
                  <img
                    src={filledSrc}
                    alt=""
                    width={size}
                    height={size}
                    className="block size-full"
                  />
                </span>
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}
