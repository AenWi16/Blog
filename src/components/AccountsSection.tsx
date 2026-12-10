import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, SlidersHorizontal } from 'lucide-react';
import { SocialAccount } from '../types';

interface AccountsSectionProps {
  accounts: SocialAccount[];
  onEditAccounts: () => void;
}

export const AccountsSection: React.FC<AccountsSectionProps> = ({
  accounts,
  onEditAccounts,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const visibleAccounts = accounts.filter((acc) => acc.enabled);

  const handleCopy = async (account: SocialAccount) => {
    const value = account.copyValue || account.handle || account.url;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(account.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === account.id ? null : current));
      }, 2000);
    } catch {
      // Clipboard API fallback ignored if denied by browser
    }
  };

  return (
    <section
      id="hesaplarim"
      className="border-b border-zinc-200 bg-zinc-50/60 py-16 lg:py-24 dark:border-zinc-800 dark:bg-[#0D0D10]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end dark:border-zinc-800">
          <div>
            <p className="font-mono text-xs tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
              04 / HESAPLARIM & BAĞLANTILAR
            </p>
            <h2
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Beni Bulabileceğin Yerler
            </h2>
          </div>

          <button
            type="button"
            onClick={onEditAccounts}
            className="inline-flex min-h-[40px] items-center gap-2 self-start border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-950 md:self-auto dark:border-zinc-700 dark:bg-[#09090B] dark:text-zinc-100 dark:hover:border-white"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Hesapları Düzenle</span>
          </button>
        </div>

        {visibleAccounts.length === 0 ? (
          <div className="mt-10 border border-zinc-200 bg-white p-10 text-center dark:border-zinc-800 dark:bg-[#09090B]">
            <p className="font-serif text-lg text-zinc-800 dark:text-zinc-200">
              Henüz aktif hesap eklenmemiş.
            </p>
            <button
              type="button"
              onClick={onEditAccounts}
              className="mt-4 inline-flex min-h-[40px] items-center bg-zinc-950 px-5 py-2 text-xs font-medium text-white dark:bg-white dark:text-zinc-950"
            >
              Hesap Ekle
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleAccounts.map((account) => {
              const isCopied = copiedId === account.id;
              return (
                <div
                  key={account.id}
                  className="group flex flex-col justify-between border border-zinc-200 bg-white p-6 transition-colors duration-150 hover:border-zinc-950 dark:border-zinc-800 dark:bg-[#09090B] dark:hover:border-white"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-xl font-medium text-zinc-950 dark:text-white">
                        {account.platform}
                      </h3>

                      <button
                        type="button"
                        onClick={() => handleCopy(account)}
                        aria-label={`${account.platform} bilgisini kopyala`}
                        className="inline-flex min-h-[32px] items-center gap-1.5 border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-white dark:hover:text-white"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Kopyalandı</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Kopyala</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {account.handle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {account.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-zinc-100 pt-4 dark:border-zinc-900">
                    <a
                      href={account.url}
                      target={account.url.startsWith('mailto:') ? undefined : '_blank'}
                      rel={account.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-zinc-950 transition-transform duration-150 group-hover:translate-x-0.5 hover:underline dark:text-white"
                    >
                      <span>Profile Git</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
