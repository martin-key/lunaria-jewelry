import { GentleIcon, HandmadeIcon, ShipsIcon } from "./icons";

const REASONS = [
  {
    Icon: HandmadeIcon,
    title: "Handmade to order",
    text: "Each piece is made by hand once you order it — never mass-produced, always a little one-of-a-kind.",
  },
  {
    Icon: GentleIcon,
    title: "Gentle on your skin",
    text: "Soft, hypoallergenic materials chosen to be kind to sensitive skin, for everyday wear.",
  },
  {
    Icon: ShipsIcon,
    title: "Ships across Bulgaria",
    text: "Carefully wrapped and sent to your door anywhere in Bulgaria, ready to gift or keep.",
  },
];

export function Reasons() {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-10">
          {REASONS.map(({ Icon, title, text }) => (
            <div key={title} className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-terracotta-soft/70 text-terracotta">
                <Icon className="h-8 w-8" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-ink">
                {title}
              </h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
