import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Plus, Search } from 'lucide-react';
import { BlogCategory, BlogPost } from '../types';
import { ResilientImage } from './ResilientImage';

interface BlogSectionProps {
  posts: BlogPost[];
  onSelectPost: (post: BlogPost) => void;
  onNewPost: () => void;
}

const CATEGORIES: BlogCategory[] = ['Tümü', 'Deneme', 'Tasarım', 'Fotoğraf', 'Teknoloji'];

export const BlogSection: React.FC<BlogSectionProps> = ({
  posts,
  onSelectPost,
  onNewPost,
}) => {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('Tümü');
  const [query, setQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      const categoryMatch = activeCategory === 'Tümü' || post.category === activeCategory;
      const searchMatch =
        !normalizedQuery ||
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.category.toLowerCase().includes(normalizedQuery);
      return categoryMatch && searchMatch;
    });
  }, [posts, activeCategory, query]);

  const leadPost = useMemo(() => {
    if (activeCategory === 'Tümü' && !query.trim()) {
      return filteredPosts.find((p) => p.featured) || filteredPosts[0];
    }
    return filteredPosts[0];
  }, [filteredPosts, activeCategory, query]);

  const remainingPosts = useMemo(() => {
    if (!leadPost) return [];
    return filteredPosts.filter((p) => p.id !== leadPost.id);
  }, [filteredPosts, leadPost]);

  const visualGridPosts = useMemo(() => {
    return remainingPosts.filter((p) => Boolean(p.coverImage)).slice(0, 3);
  }, [remainingPosts]);

  const archiveListPosts = useMemo(() => {
    const visualIds = new Set(visualGridPosts.map((p) => p.id));
    return remainingPosts.filter((p) => !visualIds.has(p.id));
  }, [remainingPosts, visualGridPosts]);

  return (
    <section
      id="blog"
      className="border-b border-zinc-200 bg-zinc-50/60 py-16 lg:py-24 dark:border-zinc-800 dark:bg-[#0D0D10]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header + Actions */}
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end dark:border-zinc-800">
          <div>
            <p className="font-mono text-xs tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
              02 / YAZILAR & NOTLAR
            </p>
            <h2
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Blog Arşivi
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-zinc-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Yazılarda ara..."
                aria-label="Blog yazılarında ara"
                className="min-h-[40px] w-52 border border-zinc-300 bg-white pr-3 pl-9 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-[#09090B] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white"
              />
            </label>

            <button
              type="button"
              onClick={onNewPost}
              className="inline-flex min-h-[40px] items-center gap-2 border border-zinc-950 bg-transparent px-4 py-2 text-xs font-medium text-zinc-950 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-zinc-950 dark:focus-visible:outline-white"
            >
              <Plus className="h-4 w-4" />
              <span>Yeni Yazı</span>
            </button>
          </div>
        </div>

        {/* Category Segmented Filter Tabs */}
        <div
          role="tablist"
          aria-label="Yazı kategorileri"
          className="mt-6 flex flex-wrap items-center gap-1.5 border-b border-zinc-200 pb-6 dark:border-zinc-800"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white ${
                  isActive
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                    : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 ? (
          <div className="mt-12 border border-zinc-200 bg-white px-8 py-16 text-center dark:border-zinc-800 dark:bg-[#09090B]">
            <p className="font-serif text-xl text-zinc-900 dark:text-zinc-100">
              Bu filtreye uygun yazı bulunamadı.
            </p>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Arama terimini temizleyebilir veya yeni bir blog yazısı ekleyebilirsin.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Tümü');
                setQuery('');
              }}
              className="mt-6 inline-flex min-h-[40px] items-center border border-zinc-950 bg-zinc-950 px-5 py-2 text-xs font-medium text-white dark:border-white dark:bg-white dark:text-zinc-950"
            >
              Tüm Yazıları Göster
            </button>
          </div>
        ) : (
          <>
            {/* Tier 1: Lead Featured Story */}
            {leadPost && (
              <article className="group mt-10 grid grid-cols-1 items-stretch border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-400 lg:grid-cols-12 dark:border-zinc-800 dark:bg-[#09090B] dark:hover:border-zinc-600">
                <div className="lg:col-span-7">
                  <button
                    type="button"
                    onClick={() => onSelectPost(leadPost)}
                    className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white"
                  >
                    <ResilientImage
                      src={leadPost.coverImage}
                      alt={leadPost.title}
                      fallbackTitle={leadPost.title}
                      aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto min-h-[280px]"
                    />
                  </button>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <div>
                    {/* Zero-pill unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-medium text-zinc-950 dark:text-zinc-100">
                        {leadPost.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{leadPost.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{leadPost.readTime}</span>
                    </div>

                    <h3
                      className="mt-4 font-serif text-2xl leading-snug font-medium text-zinc-950 sm:text-3xl dark:text-white"
                      style={{ textWrap: 'balance' }}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectPost(leadPost)}
                        className="text-left transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-white"
                      >
                        {leadPost.title}
                      </button>
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                      {leadPost.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                    <button
                      type="button"
                      onClick={() => onSelectPost(leadPost)}
                      className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-zinc-950 transition-transform duration-150 group-hover:translate-x-0.5 dark:text-white"
                    >
                      <span>Yazıyı Oku</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Tier 2: Secondary Visual Article Grid */}
            {visualGridPosts.length > 0 && (
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {visualGridPosts.map((post) => (
                  <article
                    key={post.id}
                    className="group flex flex-col justify-between border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-400 dark:border-zinc-800 dark:bg-[#09090B] dark:hover:border-zinc-600"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectPost(post)}
                        className="block w-full border-b border-zinc-200 text-left dark:border-zinc-800"
                      >
                        <ResilientImage
                          src={post.coverImage}
                          alt={post.title}
                          fallbackTitle={post.title}
                          aspectClassName="aspect-[4/3]"
                        />
                      </button>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="font-medium text-zinc-900 dark:text-zinc-100">
                            {post.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{post.date}</span>
                        </div>

                        <h3
                          className="mt-3 font-serif text-xl leading-snug font-medium text-zinc-950 dark:text-white"
                          style={{ textWrap: 'balance' }}
                        >
                          <button
                            type="button"
                            onClick={() => onSelectPost(post)}
                            className="text-left transition-opacity hover:opacity-80"
                          >
                            {post.title}
                          </button>
                        </h3>

                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-zinc-100 px-6 py-4 text-xs dark:border-zinc-900">
                      <span className="font-mono text-zinc-500 tabular-nums dark:text-zinc-400">
                        {post.readTime}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectPost(post)}
                        className="inline-flex items-center gap-1 font-medium text-zinc-950 hover:underline dark:text-white"
                      >
                        <span>Oku</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Tier 3: Compact Hairline Archive Rows */}
            {archiveListPosts.length > 0 && (
              <div className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
                <h3 className="font-mono text-xs tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
                  Diğer Kısa Notlar & Arşiv
                </h3>
                <div className="mt-4 divide-y divide-zinc-200 border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                  {archiveListPosts.map((post, index) => (
                    <button
                      key={post.id}
                      type="button"
                      onClick={() => onSelectPost(post)}
                      className="group flex w-full flex-col justify-between gap-3 py-5 text-left transition-colors hover:bg-zinc-100/70 sm:flex-row sm:items-center sm:px-3 dark:hover:bg-zinc-900/60"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-zinc-400 tabular-nums">
                          {String(index + 1 + visualGridPosts.length + 1).padStart(2, '0')}
                        </span>
                        <span className="font-serif text-lg font-medium text-zinc-950 transition-transform duration-150 group-hover:translate-x-1 dark:text-white">
                          {post.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 pl-8 text-xs text-zinc-500 sm:pl-0 dark:text-zinc-400">
                        <span>{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{post.date}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{post.readTime}</span>
                        <ArrowUpRight className="ml-1 h-4 w-4 text-zinc-400 transition-colors group-hover:text-zinc-950 dark:group-hover:text-white" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
