"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/lib/site-content";
import { Close, CrescentMoon, Menu } from "./icons";

const NAV = [
  { href: "#collection", label: "Collection" },
  { href: "#story", label: "Story" },
  { href: "#order", label: "Order" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-sand/70 bg-cream/85 backdrop-blur-md"
          : "border-b border-transparent bg-cream/0"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2 text-ink transition-opacity hover:opacity-80"
          aria-label={`${siteContent.brand.name} — back to top`}
        >
          <CrescentMoon className="h-6 w-6 text-terracotta" />
          <span className="font-serif text-2xl font-semibold tracking-wide">
            {siteContent.brand.name}
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-9 md:flex">
          {NAV.slice(0, 2).map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-semibold tracking-wide text-ink/80 transition-colors hover:text-terracotta"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#order"
              className="rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-terracotta-dark"
            >
              Order
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-linen md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-sand/60 bg-cream/95 backdrop-blur-md md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-2 sm:px-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-semibold text-ink/85 transition-colors hover:text-terracotta"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
