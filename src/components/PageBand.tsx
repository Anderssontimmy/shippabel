import type { ReactNode } from "react";

// The blue band a public page opens with. It continues the header, like the front page's hero.
export const PageBand = ({ width, children, className = "pb-12 sm:pb-16" }: { width: string; children: ReactNode; className?: string }) => (
  <div className="on-blue bg-primary-600 text-white">
    <div className={`mx-auto ${width} px-6 pt-10 sm:pt-14 ${className}`}>{children}</div>
  </div>
);
