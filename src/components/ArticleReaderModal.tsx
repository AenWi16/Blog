import React, { useEffect, useRef, useState } from 'react';
import { Pencil, X } from 'lucide-react';
import { BlogPost } from '../types';
import { ResilientImage } from './ResilientImage';

interface ArticleReaderModalProps {
  post: BlogPost | null;
  authorName: string;
  onClose: () => void;
  onEditPost: (post: BlogPost) => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  post,
  authorName,
  onClose,
  onEditPost,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!post) return;
    setProgress(0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [post, onClose]);

  if (!post) return null;

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const total = el.scrollHeight - el.clientHeight;
    if (total <= 0) {
      setProgress(100);
      return;
    }
    setProgress(Math.min(100, Math.max(0, (el.scrollTop / total) * 100)));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-0 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-4xl flex-col border border-zinc-200 bg-white text-zinc-950 shadow-2xl sm:max-h-[92vh] dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Reading Progress Bar */}
        <div className="h-0.5 w-full bg-zinc-100 dark:bg-zinc-900">
          <div
            className="h-full bg-zinc-950 transition-[width] duration-100 dark:bg-white"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Sticky Modal Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-medium text-zinc-950 dark:text-white">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{post.date}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{post.readTime}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEditPost(post)}
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Düzenle</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Yazıyı kapat"
              className="inline-flex h-10 w-10 items-center justify-center border border-zinc-200 text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Article Content */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-6 py-10 sm:px-12 sm:py-14"
        >
          <article className="mx-auto max-w-2xl">
            <header className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
              <h1
                id="article-modal-title"
                className="font-serif text-3xl leading-tight font-medium tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem] dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                {post.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
                {post.excerpt}
              </p>

              <div className="mt-6 text-xs text-zinc-500 dark:text-zinc-400">
                Yazar: <span className="font-medium text-zinc-900 dark:text-zinc-100">{authorName}</span>
              </div>
            </header>

            {post.coverImage && (
              <figure className="my-10">
                <div className="border border-zinc-200 dark:border-zinc-800">
                  <ResilientImage
                    src={post.coverImage}
                    alt={post.title}
                    fallbackTitle={post.title}
                    aspectClassName="aspect-[16/10]"
                  />
                </div>
                {post.imageCaption && (
                  <figcaption className="mt-3 font-serif text-xs text-zinc-500 italic dark:text-zinc-400">
                    {post.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}

            <div className="space-y-6 text-base leading-[1.85] text-zinc-800 sm:text-[17px] dark:text-zinc-200">
              {post.content.map((paragraph, index) => (
                <React.Fragment key={index}>
                  <p
                    className={
                      index === 0
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:leading-none first-letter:font-semibold first-letter:text-zinc-950 dark:first-letter:text-white'
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>

                  {index === 0 && post.pullQuote && (
                    <blockquote className="my-10 border-y border-zinc-200 py-6 text-center font-serif text-xl leading-relaxed text-zinc-900 italic sm:text-2xl dark:border-zinc-800 dark:text-zinc-100">
                      “{post.pullQuote}”
                    </blockquote>
                  )}
                </React.Fragment>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
