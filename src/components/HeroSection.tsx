import React from 'react';
import { ArrowDownRight, Contrast, SlidersHorizontal } from 'lucide-react';
import { ProfileData, ThemePolarity } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  profile: ProfileData;
  theme: ThemePolarity;
  onToggleTheme: () => void;
  onOpenStudio: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  theme,
  onToggleTheme,
  onOpenStudio,
}) => {
  return (
    <section
      id="ben"
      className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-12 lg:px-8 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
                {profile.kicker}
              </p>

              <h1
                className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.75rem] dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                {profile.heroTitle}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
                {profile.heroLead}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 pt-4">
              <a
                href="#blog"
                className="inline-flex min-h-[44px] items-center gap-2 border border-zinc-950 bg-zinc-950 px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:border-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-white"
              >
                <span>Yazıları Keşfet</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Siyah ve beyaz tema arasında geçiş yap"
                className="inline-flex min-h-[44px] items-center gap-2 border border-zinc-300 bg-transparent px-5 py-2.5 text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-950 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-white dark:hover:bg-zinc-900 dark:focus-visible:outline-white"
              >
                <Contrast className="h-4 w-4" />
                <span>{theme === 'dark' ? 'Beyaz Tema' : 'Siyah Tema'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenStudio}
                className="inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:text-zinc-400 dark:hover:text-white dark:focus-visible:outline-white"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Profili Düzenle</span>
              </button>
            </div>
          </div>

          {/* Right Column: Monochrome Editorial Portrait */}
          <div className="flex flex-col lg:col-span-5">
            <figure className="group flex h-full flex-col">
              <div className="flex-1 overflow-hidden border border-zinc-200 dark:border-zinc-800">
                <ResilientImage
                  src={profile.portraitUrl}
                  alt={`${profile.name} siyah beyaz portre`}
                  fallbackTitle={profile.name}
                  aspectClassName="aspect-[3/4] lg:h-full lg:aspect-auto min-h-[360px]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-serif italic">{profile.portraitCaption}</span>
                <span className="font-mono tabular-nums">01 / BEN</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Editorial Index Strip Below Split */}
        <div className="mt-14 grid grid-cols-2 border-t border-zinc-200 pt-8 sm:grid-cols-4 dark:border-zinc-800">
          {profile.facts.map((fact, idx) => (
            <div
              key={`${fact.label}-${idx}`}
              className="py-2 pr-4 sm:border-r sm:border-zinc-200 sm:pl-6 sm:first:pl-0 sm:last:border-r-0 dark:sm:border-zinc-800"
            >
              <div className="font-serif text-2xl font-medium tracking-tight text-zinc-950 tabular-nums sm:text-3xl dark:text-white">
                {fact.value}
              </div>
              <div className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {fact.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
