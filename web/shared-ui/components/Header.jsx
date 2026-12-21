
import { useState } from "react";

export default function Header({
  logo = "Guildford",
  links = [],
  ctaLabel = "Contact Us",
  ctaHref = "/contact",
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="/" className="text-2xl font-bold text-blue-700">
          {logo}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-gray-700 transition hover:text-blue-600"
            >
              {link.label}
            </a>
          ))}

          <a
            href={ctaHref}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700"
          >
            {ctaLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-gray-800 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 hover:text-blue-600"
              >
                {link.label}
              </a>
            ))}

            <a
              href={ctaHref}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-blue-600 px-4 py-3 text-center text-white"
            >
              {ctaLabel}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
