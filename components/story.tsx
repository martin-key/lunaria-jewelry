import { siteContent } from "@/lib/site-content";
import { CrescentMoon } from "./icons";

export function Story() {
  const { story } = siteContent;

  return (
    <section id="story" className="bg-linen py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Lifestyle image */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-terracotta-soft/40" />
          <div className="relative aspect-[5/6] overflow-hidden rounded-[2.5rem] border border-sand/70 bg-gradient-to-br from-[#efe3d4] to-[#ddc3ad] shadow-lg">
            {story.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={story.image}
                alt="In the Lunaria studio"
                className="h-full w-full object-cover"
              />
            ) : (
              <>
                <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/35 blur-2xl" />
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-8 text-center">
                  <CrescentMoon className="h-12 w-12 text-terracotta/55" />
                  <p className="font-serif text-xl italic text-ink/50">
                    In the studio
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Copy */}
        <div>
          <p className="eyebrow mb-4">Our story</p>
          <h2 className="font-serif text-4xl font-semibold text-ink sm:text-5xl">
            {story.heading}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft">
            {story.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-7 font-serif text-2xl italic text-terracotta">
            {story.signature}
          </p>
        </div>
      </div>
    </section>
  );
}
