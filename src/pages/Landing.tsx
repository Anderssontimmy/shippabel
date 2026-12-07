import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { lazy, Suspense, useEffect, useState, useRef, type ReactNode, type RefObject } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import parcelPhoto from "@/assets/parcel.webp";
import { ScanField } from "@/components/ScanField";
import { primaryCta, sunCta } from "@/components/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { guarantee } from "@/lib/guarantee";
import { landingCopy } from "@/lib/landingCopy";

// The moving phone loads after the page is usable, in a box that already has its height so nothing jumps.
const PlayPhone = lazy(() => import("@/components/PlayPhone"));

const FadeIn = ({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const show = reduce || isInView;

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={show ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Starts false and only becomes true once the browser reports on the element, so nothing flashes at load.
const useObserved = (ref: RefObject<HTMLElement | null>, test: (entry: IntersectionObserverEntry) => boolean) => {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setMatches(!!entry && test(entry)));
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, test]);
  return matches;
};
const scrolledPast = (entry: IntersectionObserverEntry) => !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
const reached = (entry: IntersectionObserverEntry) => entry.isIntersecting || entry.boundingClientRect.top < 0;

// The page is written for people who have never published an app and know no developer words: what they do, what we do,
// one price. Keep it short; anything technical belongs in the free check, which tells each person what their own app needs.
const { steps, faqs } = landingCopy;
const reassurances = [...landingCopy.price.reassurances, guarantee.headline];

const h2 = "text-3xl md:text-[2.6rem] font-black leading-[1.1] text-balance";

const FaqItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-surface-300">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="w-full flex items-center justify-between py-5 text-left cursor-pointer group">
        <span className="text-lg font-bold text-surface-900 group-hover:text-primary-700 transition-colors pr-4">{q}</span>
        <ChevronDown aria-hidden="true" className={`h-4 w-4 text-surface-500 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="pb-5 text-base text-surface-600 leading-relaxed">{a}</p>}
    </div>
  );
};

// The hero picture: the visitor's app as a parcel. The address label is real text laid over the photo, sized in the
// photo's own width (cqw) so it stays on the paper label at every screen size.
const Parcel = () => (
  <div className="relative h-[420px] lg:h-[600px]">
    <div className="absolute left-1/2 top-1/2 aspect-square w-[660px] -translate-x-1/2 -translate-y-[54%] [container-type:inline-size] lg:w-[760px]">
      {/* faded at the edges, and from the top, so the photo's backdrop never ends in a line under the header */}
      <div className="h-full w-full [mask-image:linear-gradient(to_bottom,transparent_14%,#000_30%)]">
        <img
          src={parcelPhoto}
          width={1024}
          height={1024}
          fetchPriority="high"
          alt="A wrapped parcel with your app on the address label"
          className="h-full w-full [mask-image:radial-gradient(closest-side,#000_52%,transparent_92%)]"
        />
      </div>
      <div className="absolute left-[39%] top-[48.7%] flex h-[17.7%] w-[26.3%] flex-col justify-between p-[1.6cqw] text-surface-900">
        <dl className="grid grid-cols-[7.2cqw_1fr] gap-y-[0.6cqw] text-[1.85cqw] leading-tight">
          {[
            ["FROM", "You"],
            ["TO", "App Store and Google Play"],
            ["INSIDE", "Daily Habits"],
          ].map(([term, value]) => (
            <div key={term} className="contents">
              <dt className="font-display pt-[0.2cqw] text-[1.5cqw] font-extrabold text-surface-500">{term}</dt>
              <dd className="font-bold">{value}</dd>
            </div>
          ))}
        </dl>
        <div aria-hidden="true" className="barcode h-[3cqw]" />
      </div>
    </div>
    <p className="absolute inset-x-0 bottom-3 text-center text-sm">Daily Habits is an example app, made up for this page.</p>
  </div>
);

// The page's story once, as a phone: an app is checked, fixed, sent to both stores and goes live. The app is made up.
const ExamplePhone = () => (
  <div className="flex flex-col items-center">
    <div
      role="img"
      aria-label="An example: an app is checked, fixed, sent to both stores and goes live."
      className="flex min-h-[560px] items-center justify-center"
    >
      <Suspense fallback={null}>
        <PlayPhone />
      </Suspense>
    </div>
    <p className="mt-2 text-center text-sm text-surface-600">An example app, made up for this page.</p>
  </div>
);

const StickyCheckBar = ({ visible }: { visible: boolean }) => (
  <div
    aria-hidden={!visible}
    className={`fixed bottom-0 left-0 right-0 z-50 border-t border-surface-200 bg-white px-4 py-3 transition-transform duration-200 sm:hidden ${
      visible ? "translate-y-0" : "translate-y-full"
    }`}
  >
    <Link
      to="/scan"
      tabIndex={visible ? 0 : -1}
      onClick={() => trackEvent("CTA Clicked", { location: "landing_sticky", action: "scan_empty" })}
      className={`${primaryCta} w-full py-3`}
    >
      Check my app now
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </Link>
  </div>
);

export const Landing = () => {
  const heroFieldRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef<HTMLElement>(null);
  const heroScrolledPast = useObserved(heroFieldRef, scrolledPast);
  const closingReached = useObserved(closingRef, reached);

  return (
    <div className="min-h-screen text-surface-900">
      {/* Hero: one blue band together with the header above it */}
      <section className="on-blue overflow-hidden bg-primary-600 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-x-5 pt-8 lg:min-h-[600px] lg:grid-cols-[1.12fr_0.88fr] lg:pt-0">
            <div ref={heroFieldRef} className="relative z-10">
              <h1 className="animate-fade-up text-[2.1rem] font-black leading-[1.04] sm:text-5xl lg:text-[3.75rem]">
                You built it.
                <span className="block text-marigold">We'll publish it.</span>
              </h1>

              <p className="animate-fade-up-delay-1 mt-6 max-w-[31ch] text-lg leading-relaxed lg:text-[1.3rem]">
                {landingCopy.intro}
              </p>

              <ScanField location="landing_hero" className="animate-fade-up-delay-3 mt-8" />

              <details className="mt-3 max-w-md text-sm">
                <summary className="cursor-pointer font-bold underline underline-offset-3">What's a GitHub link?</summary>
                <p className="mt-2 leading-relaxed">
                  It's the web address where your app's files are saved online. Tools like Lovable and Bolt have a GitHub button that
                  makes one for you. No link? Choose "upload a zip file" instead.
                </p>
              </details>
            </div>

            <Parcel />
          </div>

          <p className="relative z-10 border-t border-white/25 py-5 text-sm">
            Made for apps built with ChatGPT, Claude, Gemini, Cursor, Lovable, Bolt, Replit and v0.
          </p>
        </div>
      </section>

      {/* How it goes: three postmarks on one tracking line */}
      <section id="how-it-works" className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <FadeIn>
            <h2 className={h2}>How it goes</h2>
            <p className="mt-3 text-lg leading-relaxed text-surface-600">You do three things. We do the rest.</p>
            <ol aria-label="The three steps" className="mt-12">
              {steps.map((step, i) => (
                <li key={step.title} className="relative flex gap-6 pb-12 last:pb-0 sm:gap-8">
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1.5 left-[26px] top-[68px] w-1 bg-[repeating-linear-gradient(180deg,var(--color-primary-600)_0_11px,transparent_11px_19px)] sm:left-[33px] sm:top-[82px]"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="font-display grid h-14 w-14 shrink-0 place-items-center rounded-full border-3 border-primary-600 text-2xl font-black text-primary-600 outline-2 outline-offset-4 outline-primary-600 outline-dashed [font-stretch:122%] sm:h-[70px] sm:w-[70px] sm:text-3xl"
                  >
                    {i + 1}
                  </span>
                  <div className="pt-1 sm:pt-3">
                    <h3 className="text-xl font-extrabold sm:text-[1.45rem]">{step.title}</h3>
                    <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-surface-600">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </FadeIn>
          <ExamplePhone />
        </div>
      </section>

      {/* The price, written out like a shipping label */}
      <section className="bg-kraft py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <FadeIn>
            <h2 className={h2}>One price. No surprises.</h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="rounded-xl bg-white p-6 shadow-xl shadow-surface-900/15 sm:p-10">
              <p className="max-w-lg text-lg font-bold leading-relaxed">{landingCopy.price.line}</p>
              <ul className="mt-6 space-y-3 border-t-2 border-surface-900 pt-6">
                {reassurances.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-surface-700">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-surface-600">{landingCopy.price.fees}</p>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-6 border-t-2 border-surface-900 pt-7">
                <Link
                  to="/scan"
                  onClick={() => trackEvent("CTA Clicked", { location: "landing_price", action: "scan_empty" })}
                  className={primaryCta}
                >
                  Check my app for free
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <div aria-hidden="true" className="barcode hidden h-11 w-36 sm:block" />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <FadeIn>
            <h2 className={h2}>You're probably wondering</h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            {faqs.map((faq) => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}
          </FadeIn>
        </div>
      </section>

      {/* Closing action */}
      <section ref={closingRef} className="on-blue border-b border-white/20 bg-primary-600 py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <FadeIn>
            <h2 className={h2}>Find out what's in the way.</h2>
            <p className="mt-4 max-w-md text-lg">Paste your link. The check is free and takes about 30 seconds.</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                to="/scan"
                onClick={() => trackEvent("CTA Clicked", { location: "landing_footer", action: "scan_empty" })}
                className={sunCta}
              >
                Check my app now
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link to="/scan/demo" className="text-base font-bold underline underline-offset-3">
                See an example report
              </Link>
            </div>
            <p className="mt-6 text-base">
              Questions first? Email{" "}
              <a href="mailto:hello@shippabel.com" className="font-bold underline underline-offset-3">hello@shippabel.com</a>.
            </p>
          </FadeIn>
        </div>
      </section>

      <StickyCheckBar visible={heroScrolledPast && !closingReached} />
    </div>
  );
};
