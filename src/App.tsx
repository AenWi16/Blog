/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { DEFAULT_SITE_DATA } from './data/defaultData';
import { BlogPost, ProfileData, SiteData, SocialAccount, ThemePolarity } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BlogSection } from './components/BlogSection';
import { AboutSection } from './components/AboutSection';
import { AccountsSection } from './components/AccountsSection';
import { Footer } from './components/Footer';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { StudioDrawer, StudioTab } from './components/StudioDrawer';

const STORAGE_DATA_KEY = 'monokrom_blog_site_data_v1';
const STORAGE_THEME_KEY = 'monokrom_blog_theme_v1';

function loadInitialData(): SiteData {
  try {
    const raw = localStorage.getItem(STORAGE_DATA_KEY);
    if (!raw) return DEFAULT_SITE_DATA;
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    return {
      profile: parsed.profile ?? DEFAULT_SITE_DATA.profile,
      posts: Array.isArray(parsed.posts) ? parsed.posts : DEFAULT_SITE_DATA.posts,
      accounts: Array.isArray(parsed.accounts)
        ? parsed.accounts
        : DEFAULT_SITE_DATA.accounts,
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

function loadInitialTheme(): ThemePolarity {
  try {
    const stored = localStorage.getItem(STORAGE_THEME_KEY);
    return stored === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [siteData, setSiteData] = useState<SiteData>(loadInitialData);
  const [theme, setTheme] = useState<ThemePolarity>(loadInitialTheme);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<StudioTab>('profile');
  const [studioPostId, setStudioPostId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(siteData));
    } catch {
      // Ignore storage quota errors
    }
  }, [siteData]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const openStudio = (tab: StudioTab = 'profile', postId: string | null = null) => {
    setStudioTab(tab);
    setStudioPostId(postId);
    setStudioOpen(true);
  };

  const handleSaveProfile = (profile: ProfileData) => {
    setSiteData((prev) => ({ ...prev, profile }));
  };

  const handleSavePost = (savedPost: BlogPost) => {
    setSiteData((prev) => {
      const exists = prev.posts.some((p) => p.id === savedPost.id);
      let nextPosts = exists
        ? prev.posts.map((p) => (p.id === savedPost.id ? savedPost : p))
        : [savedPost, ...prev.posts];

      if (savedPost.featured) {
        nextPosts = nextPosts.map((p) =>
          p.id === savedPost.id ? p : { ...p, featured: false }
        );
      }
      return { ...prev, posts: nextPosts };
    });

    if (activePost?.id === savedPost.id) {
      setActivePost(savedPost);
    }
  };

  const handleDeletePost = (id: string) => {
    setSiteData((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== id),
    }));
    if (activePost?.id === id) {
      setActivePost(null);
    }
  };

  const handleSaveAccounts = (accounts: SocialAccount[]) => {
    setSiteData((prev) => ({ ...prev, accounts }));
  };

  const handleResetAll = () => {
    setSiteData(DEFAULT_SITE_DATA);
    try {
      localStorage.removeItem(STORAGE_DATA_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950 transition-colors duration-200 dark:bg-[#09090B] dark:text-zinc-50">
      <Navbar
        brandName={siteData.profile.name}
        onOpenStudio={() => openStudio('profile', null)}
      />

      <main>
        <HeroSection
          profile={siteData.profile}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenStudio={() => openStudio('profile', null)}
        />

        <BlogSection
          posts={siteData.posts}
          onSelectPost={(post) => setActivePost(post)}
          onNewPost={() => openStudio('blog', null)}
        />

        <AboutSection profile={siteData.profile} />

        <AccountsSection
          accounts={siteData.accounts}
          onEditAccounts={() => openStudio('accounts', null)}
        />
      </main>

      <Footer brandName={siteData.profile.name} />

      <ArticleReaderModal
        post={activePost}
        authorName={siteData.profile.name}
        onClose={() => setActivePost(null)}
        onEditPost={(post) => {
          setActivePost(null);
          openStudio('blog', post.id);
        }}
      />

      <StudioDrawer
        isOpen={studioOpen}
        initialTab={studioTab}
        initialPostId={studioPostId}
        data={siteData}
        onClose={() => setStudioOpen(false)}
        onSaveProfile={handleSaveProfile}
        onSavePost={handleSavePost}
        onDeletePost={handleDeletePost}
        onSaveAccounts={handleSaveAccounts}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
