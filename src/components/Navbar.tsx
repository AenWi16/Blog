import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  brandName: string;
  onOpenStudio: () => void;
}

const NAV_LINKS = [
  { href: '#ben', label: 'Ben' },
  { href: '#blog', label: 'Blog' },
  { href: '#hakkimda', label: 'Hakkımda' },
  { href: '#hesaplarim', label: 'Hesaplarım' },
];

export const Navbar: React.FC<NavbarProps> = ({ brandName, onOpenStudio }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-sm dark:border-zinc-800 dark:bg-[#09090B]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#ben"
          className="font-serif text-xl font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:text-white dark:focus-visible:outline-white"
        >
          {brandName}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-950 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-zinc-950 after:transition-transform after:duration-150 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:hover:text-white dark:after:bg-white dark:focus-visible:outline-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenStudio}
            className="hidden md:inline-flex min-h-[40px] items-center justify-center border border-zinc-950 bg-zinc-950 px-5 py-2 text-xs font-medium tracking-wide text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:border-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-white"
          >
            Sayfayı Düzenle
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="inline-flex h-11 w-11 items-center justify-center border border-zinc-200 text-zinc-950 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-zinc-950 md:hidden dark:border-zinc-800 dark:text-white dark:hover:bg-zinc-900 dark:focus-visible:outline-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-6 py-5 md:hidden dark:border-zinc-800 dark:bg-[#09090B]">
          <nav aria-label="Mobil gezinme" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-zinc-100 text-base font-medium text-zinc-900 dark:border-zinc-900 dark:text-zinc-100"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenStudio();
            }}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white dark:bg-white dark:text-zinc-950"
          >
            Sayfayı Düzenle
          </button>
        </div>
      )}
    </header>
  );
};
