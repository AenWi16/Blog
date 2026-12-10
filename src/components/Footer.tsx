import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  brandName: string;
}

export const Footer: React.FC<FooterProps> = ({ brandName }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white py-10 text-sm text-zinc-500 dark:bg-[#09090B] dark:text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-serif text-base font-medium text-zinc-950 dark:text-white">
            {brandName}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-xs">© 2026 Tüm hakları saklıdır.</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs">
          <a href="#ben" className="hover:text-zinc-950 dark:hover:text-white">
            Ben
          </a>
          <a href="#blog" className="hover:text-zinc-950 dark:hover:text-white">
            Blog
          </a>
          <a href="#hakkimda" className="hover:text-zinc-950 dark:hover:text-white">
            Hakkımda
          </a>
          <a href="#hesaplarim" className="hover:text-zinc-950 dark:hover:text-white">
            Hesaplarım
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[36px] items-center gap-1 font-medium text-zinc-950 hover:underline dark:text-white"
          >
            <span>Yukarı Çık</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
