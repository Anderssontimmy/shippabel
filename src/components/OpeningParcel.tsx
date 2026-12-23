import { useInView } from "framer-motion";
import { type ReactNode, useRef } from "react";

/**
 * The parcel from the top of the front page, opening: once it is in view its flaps fold out and what was inside rises from
 * it. The box is drawn twice in the same 3D space, once behind the content and once in front of it, so the content really
 * stands in the box. The movement is CSS (.parcel-* in index.css). The content is mounted when the parcel opens.
 */
export const OpeningParcel = ({ children }: { children: ReactNode }) => {
  const box = useRef<HTMLDivElement>(null);
  const open = useInView(box, { once: true, amount: 0.75 });

  return (
    <div className="parcel-stage" data-open={open}>
      <div className="parcel-clip">
        <div aria-hidden="true" className="parcel-box">
          <span className="parcel-back" />
          <span className="parcel-side parcel-left" />
          <span className="parcel-side parcel-right" />
          <span className="parcel-flap parcel-flap-left" />
          <span className="parcel-flap parcel-flap-right" />
          <span className="parcel-flap parcel-flap-back" />
        </div>
        <div className="parcel-content">{open && children}</div>
        <div ref={box} aria-hidden="true" className="parcel-box">
          <span className="parcel-front">
            <span className="parcel-label">
              <small>FROM</small>
              <span>You</span>
              <small>TO</small>
              <span>App Store and Google Play</span>
              <span className="barcode col-span-2 mt-1 h-5" />
            </span>
          </span>
          <span className="parcel-flap parcel-flap-front" />
        </div>
      </div>
    </div>
  );
};
