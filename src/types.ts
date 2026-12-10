export type ThemePolarity = 'dark' | 'light';

export type BlogCategory = 'Tümü' | 'Deneme' | 'Tasarım' | 'Fotoğraf' | 'Teknoloji';

export interface BlogPost {
  id: string;
  title: string;
  category: Exclude<BlogCategory, 'Tümü'>;
  date: string;
  readTime: string;
  excerpt: string;
  coverImage?: string;
  imageCaption?: string;
  pullQuote?: string;
  content: string[];
  featured?: boolean;
}

export interface SocialAccount {
  id: string;
  platform: string;
  handle: string;
  url: string;
  description: string;
  copyValue?: string;
  enabled: boolean;
}

export interface DisciplineItem {
  index: string;
  title: string;
  detail: string;
}

export interface ProfileFact {
  label: string;
  value: string;
}

export interface ProfileData {
  name: string;
  kicker: string;
  heroTitle: string;
  heroLead: string;
  portraitUrl: string;
  portraitCaption: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  disciplines: DisciplineItem[];
  facts: ProfileFact[];
  metaDetails: {
    term: string;
    detail: string;
  }[];
}

export interface SiteData {
  profile: ProfileData;
  posts: BlogPost[];
  accounts: SocialAccount[];
}
