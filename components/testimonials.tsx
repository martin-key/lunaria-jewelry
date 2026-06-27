import { siteContent } from "@/lib/site-content";
import { Quote } from "./icons";

export function Testimonials() {
  const testimonials = siteContent.testimonials;
  return (
    <section className="bg-linen py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Kind words</p>
          <h2 className="font-serif text-4xl font-semibold text-ink sm:text-5xl">
            Loved by their owners
          </h2>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-3xl border border-sand/70 bg-cream p-7 shadow-sm"
            >
              <Quote className="h-8 w-8 text-terracotta/70" />
              <blockquote className="mt-4 flex-1 font-serif text-lg italic leading-relaxed text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-ink">
                {t.name}
                <span className="font-normal text-ink-soft"> · {t.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
