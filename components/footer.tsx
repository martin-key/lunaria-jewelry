import { siteContent } from "@/lib/site-content";
import { CrescentMoon, Facebook, Instagram, Mail } from "./icons";

export function Footer() {
  const { name, contact } = {
    name: siteContent.brand.name,
    contact: siteContent.contact,
  };
  return (
    <footer className="border-t border-sand/60 bg-linen">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <CrescentMoon className="h-6 w-6 text-terracotta" />
              <span className="font-serif text-2xl font-semibold text-ink">
                {name}
              </span>
            </div>
            <p className="mt-2 text-sm text-ink-soft">
              Handmade jewelry, made with love in Bulgaria.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 md:items-end">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-terracotta"
            >
              <Mail className="h-5 w-5" />
              {contact.email}
            </a>
            <div className="flex items-center gap-3">
              <a
                href={contact.instagram}
                aria-label={`${name} on Instagram`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sand text-ink transition-colors hover:border-terracotta hover:text-terracotta"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={contact.facebook}
                aria-label={`${name} on Facebook`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sand text-ink transition-colors hover:border-terracotta hover:text-terracotta"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-sand/60 pt-6 text-center text-xs text-ink-soft">
          <p>
            © {new Date().getFullYear()} {name} · Made with love 💛 ·
            Every piece handmade to order
          </p>
        </div>
      </div>
    </footer>
  );
}
