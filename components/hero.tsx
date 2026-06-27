import { siteContent } from "@/lib/site-content";
import { CrescentMoon } from "./icons";

export function Hero() {
  const { brand } = siteContent;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-sand/50"
    >
      {/* Soft decorative shapes */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-terracotta-soft/60 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-linen blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <p className="eyebrow mb-5">Handmade jewelry · Made in Bulgaria</p>
          <h1 className="font-serif text-6xl font-semibold leading-[0.95] text-ink sm:text-7xl lg:text-8xl">
            {brand.name}
          </h1>
          <p className="mx-auto mt-5 max-w-md font-serif text-2xl italic text-terracotta lg:mx-0">
            {brand.tagline}
          </p>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ink-soft lg:mx-0">
            {brand.heroIntro}
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#collection"
              className="w-full rounded-full bg-terracotta px-7 py-3 text-center text-sm font-semibold tracking-wide text-cream shadow-sm transition-colors hover:bg-terracotta-dark sm:w-auto"
            >
              View the Collection
            </a>
            <a
              href="#order"
              className="w-full rounded-full border border-sand bg-cream/60 px-7 py-3 text-center text-sm font-semibold tracking-wide text-ink transition-colors hover:border-terracotta hover:text-terracotta sm:w-auto"
            >
              Place an order
            </a>
          </div>
        </div>

        {/* Signature piece */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="absolute inset-0 -rotate-6 rounded-[2.5rem] bg-terracotta-soft/50" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-sand/70 bg-gradient-to-br from-[#f4e8db] to-[#e3c8b6] shadow-xl">
            {brand.heroImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={brand.heroImage}
                alt={`${brand.name} signature piece`}
                className="h-full w-full object-cover"
              />
            ) : (
              <>
                <div className="pointer-events-none absolute -left-12 -top-12 h-48 w-48 rounded-full bg-white/40 blur-2xl" />
                <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-8 text-center">
                  <CrescentMoon className="h-16 w-16 text-terracotta/60" />
                  <p className="font-serif text-2xl italic text-ink/55">
                    {brand.heroImageCaption}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/35">
                    Signature piece
                  </p>
                </div>
              </>
            )}
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-sand/70 bg-cream px-5 py-3 shadow-lg">
            <p className="font-serif text-lg font-semibold text-ink">
              One of a kind
            </p>
            <p className="text-xs text-ink-soft">No two pieces alike</p>
          </div>
        </div>
      </div>
    </section>
  );
}
