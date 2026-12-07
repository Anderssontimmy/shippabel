// The mark: a parcel seen from the corner, with a strip of tape. public/favicon.svg draws the same shapes.
export const LogoMark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-[30px] w-[30px] shrink-0 ${className}`}>
    <path d="M12 1.5 22.5 6.75 12 12 1.5 6.75Z" fill="#f3d9b1" />
    <path d="M1.5 6.75 12 12V22.5L1.5 17.25Z" fill="#dcb783" />
    <path d="M22.5 6.75 12 12V22.5L22.5 17.25Z" fill="#b58c5b" />
    <path d="M5.2 4.9 8.8 3.1 19.3 8.35 15.7 10.15Z" fill="#ffc038" />
    <path d="M15.7 10.15 19.3 8.35V13.4L15.7 15.2Z" fill="#e09a17" />
  </svg>
);
