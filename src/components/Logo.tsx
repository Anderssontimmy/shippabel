// The mark: a taped parcel. public/favicon.svg draws the same shapes.
export const LogoMark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 26 22" aria-hidden="true" className={`h-[22px] w-[26px] shrink-0 ${className}`}>
    <rect width="26" height="22" rx="2" fill="var(--color-kraft)" />
    <rect x="10" width="6" height="22" fill="var(--color-marigold)" />
  </svg>
);
