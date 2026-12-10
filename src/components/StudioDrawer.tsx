import React, { useEffect, useState } from 'react';
import { Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { BlogPost, ProfileData, SiteData, SocialAccount } from '../types';

export type StudioTab = 'profile' | 'blog' | 'accounts';

interface StudioDrawerProps {
  isOpen: boolean;
  initialTab: StudioTab;
  initialPostId?: string | null;
  data: SiteData;
  onClose: () => void;
  onSaveProfile: (profile: ProfileData) => void;
  onSavePost: (post: BlogPost) => void;
  onDeletePost: (id: string) => void;
  onSaveAccounts: (accounts: SocialAccount[]) => void;
  onResetAll: () => void;
}

const BLOG_CATEGORIES: BlogPost['category'][] = [
  'Deneme',
  'Tasarım',
  'Fotoğraf',
  'Teknoloji',
];

const COVER_PRESETS: { label: string; path: string }[] = [
  { label: 'Görsel Yok (Sadece Tipografi)', path: '' },
  { label: 'Mimari Işık & Gölge', path: '/src/assets/images/blog_architecture_shadow_1796885799521.jpg' },
  { label: 'Sabah Masası & Defter', path: '/src/assets/images/blog_desk_minimal_1796885799693.jpg' },
  { label: 'Yağmurlu Sokak 35mm', path: '/src/assets/images/blog_street_rain_1796885799824.jpg' },
  { label: 'Analog Telemetre & Kitap', path: '/src/assets/images/blog_analog_camera_1796885800473.jpg' },
];

export const StudioDrawer: React.FC<StudioDrawerProps> = ({
  isOpen,
  initialTab,
  initialPostId,
  data,
  onClose,
  onSaveProfile,
  onSavePost,
  onDeletePost,
  onSaveAccounts,
  onResetAll,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>(initialTab);
  const [profileDraft, setProfileDraft] = useState<ProfileData>(data.profile);
  const [accountsDraft, setAccountsDraft] = useState<SocialAccount[]>(data.accounts);
  const [selectedPostId, setSelectedPostId] = useState<string>('__new__');

  const [postTitle, setPostTitle] = useState('');
  const [postCategory, setPostCategory] = useState<BlogPost['category']>('Deneme');
  const [postDate, setPostDate] = useState('09 Aralık 2026');
  const [postReadTime, setPostReadTime] = useState('4 dk okuma');
  const [postExcerpt, setPostExcerpt] = useState('');
  const [postCover, setPostCover] = useState('');
  const [postQuote, setPostQuote] = useState('');
  const [postBody, setPostBody] = useState('');
  const [postFeatured, setPostFeatured] = useState(false);

  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    setProfileDraft(data.profile);
    setAccountsDraft(data.accounts);
    setFeedback(null);

    if (initialPostId) {
      const existing = data.posts.find((p) => p.id === initialPostId);
      if (existing) {
        loadPostIntoForm(existing);
      } else {
        resetPostForm();
      }
    } else if (initialTab === 'blog') {
      resetPostForm();
    }
  }, [isOpen, initialTab, initialPostId, data]);

  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, onClose]);

  const loadPostIntoForm = (post: BlogPost) => {
    setSelectedPostId(post.id);
    setPostTitle(post.title);
    setPostCategory(post.category);
    setPostDate(post.date);
    setPostReadTime(post.readTime);
    setPostExcerpt(post.excerpt);
    setPostCover(post.coverImage || '');
    setPostQuote(post.pullQuote || '');
    setPostBody(post.content.join('\n\n'));
    setPostFeatured(Boolean(post.featured));
  };

  const resetPostForm = () => {
    setSelectedPostId('__new__');
    setPostTitle('');
    setPostCategory('Deneme');
    setPostDate('09 Aralık 2026');
    setPostReadTime('4 dk okuma');
    setPostExcerpt('');
    setPostCover('');
    setPostQuote('');
    setPostBody('');
    setPostFeatured(false);
  };

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 2500);
  };

  if (!isOpen) return null;

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(profileDraft);
    showToast('Profil ve Hakkımda bilgileri kaydedildi.');
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postExcerpt.trim()) return;

    const paragraphs = postBody
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    const newPost: BlogPost = {
      id:
        selectedPostId === '__new__'
          ? `yazi-${Date.now()}`
          : selectedPostId,
      title: postTitle.trim(),
      category: postCategory,
      date: postDate.trim() || '09 Aralık 2026',
      readTime: postReadTime.trim() || '4 dk okuma',
      excerpt: postExcerpt.trim(),
      coverImage: postCover.trim() || undefined,
      pullQuote: postQuote.trim() || undefined,
      content: paragraphs.length > 0 ? paragraphs : [postExcerpt.trim()],
      featured: postFeatured,
    };

    onSavePost(newPost);
    setSelectedPostId(newPost.id);
    showToast(selectedPostId === '__new__' ? 'Yeni yazı yayınlandı.' : 'Yazı güncellendi.');
  };

  const handleAccountsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAccounts(accountsDraft);
    showToast('Hesaplarınız güncellendi.');
  };

  const updateAccountField = (
    id: string,
    field: keyof SocialAccount,
    value: string | boolean
  ) => {
    setAccountsDraft((prev) =>
      prev.map((acc) => (acc.id === id ? { ...acc, [field]: value } : acc))
    );
  };

  const addCustomAccount = () => {
    const id = `hesap-${Date.now()}`;
    setAccountsDraft((prev) => [
      ...prev,
      {
        id,
        platform: 'Yeni Platform',
        handle: '@kullanici',
        url: 'https://',
        description: 'Kısa açıklama',
        copyValue: '@kullanici',
        enabled: true,
      },
    ]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="İçerik Düzenleme Stüdyosu"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-2xl flex-col border-l border-zinc-200 bg-white text-zinc-950 shadow-2xl dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div>
            <h2 className="font-serif text-xl font-medium">Düzenleme Stüdyosu</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Değişiklikler anında tarayıcına kaydedilir.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetAll();
                showToast('Varsayılan tasarıma dönüldü.');
              }}
              title="Varsayılana sıfırla"
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-white dark:hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Sıfırla</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Düzenleme panelini kapat"
              className="inline-flex h-10 w-10 items-center justify-center border border-zinc-200 text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Studio Tabs */}
        <div className="flex border-b border-zinc-200 px-6 dark:border-zinc-800">
          {(
            [
              { id: 'profile', label: 'Ben & Hakkımda' },
              { id: 'blog', label: 'Blog Yazıları' },
              { id: 'accounts', label: 'Hesaplarım' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`border-b-2 px-4 py-3 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'border-zinc-950 text-zinc-950 dark:border-white dark:text-white'
                    : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div className="border-b border-zinc-200 bg-zinc-950 px-6 py-2.5 text-xs font-medium text-white dark:border-zinc-800 dark:bg-white dark:text-zinc-950">
            {feedback}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Ad Soyad / Marka
                  </label>
                  <input
                    type="text"
                    value={profileDraft.name}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, name: e.target.value })
                    }
                    className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:focus:border-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Üst Etiket (Konum / Rol)
                  </label>
                  <input
                    type="text"
                    value={profileDraft.kicker}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, kicker: e.target.value })
                    }
                    className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:focus:border-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Ana Başlık (Ben)
                </label>
                <input
                  type="text"
                  value={profileDraft.heroTitle}
                  onChange={(e) =>
                    setProfileDraft({ ...profileDraft, heroTitle: e.target.value })
                  }
                  className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:focus:border-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Kısa Giriş Metni
                </label>
                <textarea
                  rows={3}
                  value={profileDraft.heroLead}
                  onChange={(e) =>
                    setProfileDraft({ ...profileDraft, heroLead: e.target.value })
                  }
                  className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm leading-relaxed focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:focus:border-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Hakkımda Başlığı
                </label>
                <input
                  type="text"
                  value={profileDraft.aboutHeading}
                  onChange={(e) =>
                    setProfileDraft({
                      ...profileDraft,
                      aboutHeading: e.target.value,
                    })
                  }
                  className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:focus:border-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Hakkımda Metni (Paragrafları boş satırla ayır)
                </label>
                <textarea
                  rows={5}
                  value={profileDraft.aboutParagraphs.join('\n\n')}
                  onChange={(e) =>
                    setProfileDraft({
                      ...profileDraft,
                      aboutParagraphs: e.target.value
                        .split(/\n{2,}/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    })
                  }
                  className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm leading-relaxed focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:focus:border-white"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="min-h-[42px] bg-zinc-950 px-6 py-2.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Profili Kaydet
                </button>
              </div>
            </form>
          )}

          {activeTab === 'blog' && (
            <div className="space-y-6">
              {/* Post Selector */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                <div className="flex-1">
                  <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Düzenlenecek Yazı
                  </label>
                  <select
                    value={selectedPostId}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '__new__') {
                        resetPostForm();
                      } else {
                        const found = data.posts.find((p) => p.id === val);
                        if (found) loadPostIntoForm(found);
                      }
                    }}
                    className="mt-1.5 w-full border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-[#09090B] dark:text-white dark:focus:border-white"
                  >
                    <option value="__new__">+ Yeni Yazı Oluştur</option>
                    {data.posts.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedPostId !== '__new__' && (
                  <button
                    type="button"
                    onClick={() => {
                      onDeletePost(selectedPostId);
                      resetPostForm();
                      showToast('Yazı silindi.');
                    }}
                    className="mt-5 inline-flex min-h-[38px] items-center gap-1.5 border border-zinc-300 px-3 py-2 text-xs font-medium text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Sil</span>
                  </button>
                )}
              </div>

              <form onSubmit={handlePostSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Yazı Başlığı *
                  </label>
                  <input
                    required
                    type="text"
                    value={postTitle}
                    onChange={(e) => setPostTitle(e.target.value)}
                    placeholder="Örn: Sessizliğin Tasarımı"
                    className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:focus:border-white"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      Kategori
                    </label>
                    <select
                      value={postCategory}
                      onChange={(e) =>
                        setPostCategory(e.target.value as BlogPost['category'])
                      }
                      className="mt-1.5 w-full border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-[#09090B]"
                    >
                      {BLOG_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      Tarih
                    </label>
                    <input
                      type="text"
                      value={postDate}
                      onChange={(e) => setPostDate(e.target.value)}
                      className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      Okuma Süresi
                    </label>
                    <input
                      type="text"
                      value={postReadTime}
                      onChange={(e) => setPostReadTime(e.target.value)}
                      className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Kapak Görseli
                  </label>
                  <select
                    value={postCover}
                    onChange={(e) => setPostCover(e.target.value)}
                    className="mt-1.5 w-full border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-[#09090B]"
                  >
                    {COVER_PRESETS.map((preset) => (
                      <option key={preset.label} value={preset.path}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Kısa Özet *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={postExcerpt}
                    onChange={(e) => setPostExcerpt(e.target.value)}
                    placeholder="Kartlarda görünecek 1-2 cümlelik özet..."
                    className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Öne Çıkan Alıntı (İsteğe bağlı)
                  </label>
                  <input
                    type="text"
                    value={postQuote}
                    onChange={(e) => setPostQuote(e.target.value)}
                    placeholder="Yazı içinde vurgulanacak cümle..."
                    className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Yazı İçeriği (Paragrafları boş satırla ayır)
                  </label>
                  <textarea
                    rows={6}
                    value={postBody}
                    onChange={(e) => setPostBody(e.target.value)}
                    placeholder="Yazının tam metnini buraya yaz..."
                    className="mt-1.5 w-full border border-zinc-300 bg-transparent px-3 py-2 text-sm leading-relaxed dark:border-zinc-700"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    checked={postFeatured}
                    onChange={(e) => setPostFeatured(e.target.checked)}
                    className="h-4 w-4 accent-zinc-950 dark:accent-white"
                  />
                  <span>Ana sayfadaki büyük öne çıkan yazı olsun</span>
                </label>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="min-h-[42px] bg-zinc-950 px-6 py-2.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    {selectedPostId === '__new__'
                      ? 'Yazıyı Yayınla'
                      : 'Değişiklikleri Kaydet'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'accounts' && (
            <form onSubmit={handleAccountsSubmit} className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Görünmesini istediğin sosyal medya hesaplarını ve bağlantılarını düzenle.
                </p>
                <button
                  type="button"
                  onClick={addCustomAccount}
                  className="inline-flex min-h-[36px] items-center gap-1.5 border border-zinc-300 px-3 py-1.5 text-xs font-medium hover:border-zinc-950 dark:border-zinc-700 dark:hover:border-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Hesap Ekle</span>
                </button>
              </div>

              <div className="space-y-4">
                {accountsDraft.map((account) => (
                  <div
                    key={account.id}
                    className="space-y-3 border border-zinc-200 p-4 dark:border-zinc-800"
                  >
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 text-xs font-medium">
                        <input
                          type="checkbox"
                          checked={account.enabled}
                          onChange={(e) =>
                            updateAccountField(account.id, 'enabled', e.target.checked)
                          }
                          className="h-4 w-4 accent-zinc-950 dark:accent-white"
                        />
                        <span>{account.platform} Görünür</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] text-zinc-500">
                          Platform
                        </label>
                        <input
                          type="text"
                          value={account.platform}
                          onChange={(e) =>
                            updateAccountField(account.id, 'platform', e.target.value)
                          }
                          className="mt-1 w-full border border-zinc-300 bg-transparent px-2.5 py-1.5 text-xs dark:border-zinc-700"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-zinc-500">
                          Kullanıcı Adı / Görünen Metin
                        </label>
                        <input
                          type="text"
                          value={account.handle}
                          onChange={(e) =>
                            updateAccountField(account.id, 'handle', e.target.value)
                          }
                          className="mt-1 w-full border border-zinc-300 bg-transparent px-2.5 py-1.5 text-xs dark:border-zinc-700"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-zinc-500">
                        Bağlantı URL
                      </label>
                      <input
                        type="text"
                        value={account.url}
                        onChange={(e) =>
                          updateAccountField(account.id, 'url', e.target.value)
                        }
                        className="mt-1 w-full border border-zinc-300 bg-transparent px-2.5 py-1.5 text-xs dark:border-zinc-700"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-zinc-500">
                        Açıklama
                      </label>
                      <input
                        type="text"
                        value={account.description}
                        onChange={(e) =>
                          updateAccountField(account.id, 'description', e.target.value)
                        }
                        className="mt-1 w-full border border-zinc-300 bg-transparent px-2.5 py-1.5 text-xs dark:border-zinc-700"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="submit"
                className="min-h-[42px] bg-zinc-950 px-6 py-2.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Hesapları Kaydet
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
};
