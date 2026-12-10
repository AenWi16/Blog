import React from 'react';
import { ProfileData } from '../types';

interface AboutSectionProps {
  profile: ProfileData;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  return (
    <section
      id="hakkimda"
      className="border-b border-zinc-200 bg-white py-16 lg:py-24 dark:border-zinc-800 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading & Focus Disciplines */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
              03 / HAKKIMDA
            </p>
            <h2
              className="mt-2 font-serif text-3xl leading-tight font-medium tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {profile.aboutHeading}
            </h2>

            <div className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
              {profile.disciplines.map((item) => (
                <div key={item.index} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {item.index}.
                    </span>
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Narrative Prose & Hairline Definition List */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-6 text-base leading-[1.8] text-zinc-700 sm:text-[17px] dark:text-zinc-300">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-12 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
              {profile.metaDetails.map((item, idx) => (
                <div
                  key={`${item.term}-${idx}`}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-xs font-medium tracking-wide text-zinc-500 uppercase sm:col-span-4 dark:text-zinc-400">
                    {item.term}
                  </dt>
                  <dd className="text-sm text-zinc-900 sm:col-span-8 dark:text-zinc-100">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
