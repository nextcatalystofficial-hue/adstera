export type Language = 'en' | 'hi';

export type BilingualText = {
  en: string;
  hi: string;
};

export type ToolCategory = 'calculators' | 'student' | 'image' | 'text' | 'pdf' | 'converters';

export type ToolId =
  | 'percentage-calculator'
  | 'age-calculator'
  | 'gst-calculator'
  | 'marks-calculator'
  | 'attendance-calculator'
  | 'word-counter'
  | 'character-counter'
  | 'text-case-converter'
  | 'image-compressor'
  | 'image-resizer'
  | 'unit-converter'
  | 'pdf-utilities';

export interface ToolFaq {
  question: BilingualText;
  answer: BilingualText;
}

export interface ToolDefinition {
  id: ToolId;
  slug: string;
  category: ToolCategory;
  secondaryCategories?: ToolCategory[];
  iconName: string;
  name: BilingualText;
  shortDesc: BilingualText;
  longIntro: BilingualText;
  seoTitle: BilingualText;
  seoDescription: BilingualText;
  keywords: string[];
  popular: boolean;
  trending?: boolean;
  recentlyAdded?: boolean;
  isBrowserPrivate?: boolean;
  instructions: BilingualText[];
  faqs: ToolFaq[];
  relatedIds: ToolId[];
}

export interface BlogSection {
  heading: BilingualText;
  paragraphs: BilingualText[];
  relatedToolId?: ToolId;
}

export interface BlogPost {
  slug: string;
  title: BilingualText;
  excerpt: BilingualText;
  seoTitle: BilingualText;
  seoDescription: BilingualText;
  category: BilingualText;
  publishedDate: string;
  readTimeMinutes: number;
  image: string;
  imageAlt: BilingualText;
  sections: BlogSection[];
  relatedToolIds: ToolId[];
}

export type AdFormat = 'display_banner' | 'native_banner' | 'social_bar' | 'popunder';

export type AdSlotId =
  | 'rzk_below_nav'
  | 'rzk_below_hero'
  | 'rzk_between_tools'
  | 'rzk_between_content'
  | 'rzk_below_calc_result'
  | 'rzk_below_image_result'
  | 'rzk_in_article'
  | 'rzk_before_footer'
  | 'rzk_desktop_sidebar'
  | 'rzk_responsive_infeed';

export interface AdSlotConfig {
  id: AdSlotId;
  name: string;
  locationDescription: string;
  format: 'display_banner' | 'native_banner';
  enabled: boolean;
  desktopEnabled: boolean;
  mobileEnabled: boolean;
  desktopSize: string;
  mobileSize: string;
  minHeightDesktop: number;
  minHeightMobile: number;
  lazyLoad: boolean;
  /** Official Adsterra Zone/Key ID provided in your publisher dashboard. Keep empty until approved. */
  zoneKey: string;
  /** Official Adsterra script embed snippet pasted from your Adsterra publisher account. */
  scriptSnippet: string;
}

export interface GlobalAdFormatConfig {
  enabled: boolean;
  desktopEnabled: boolean;
  mobileEnabled: boolean;
  /** Maximum triggers per session (relevant for Popunder / Social Bar policy compliance). */
  frequencyCapPerSession: number;
  /** Minimum delay in seconds before activation so initial UX and Core Web Vitals remain clean. */
  delaySeconds: number;
  scriptUrl: string;
  notes: string;
}

export interface AdsterraSettings {
  globalAdsEnabled: boolean;
  showSlotPlaceholdersWhenEmpty: boolean;
  publisherIdPlaceholder: string;
  googleAnalyticsId: string;
  googleSearchConsoleToken: string;
  socialBar: GlobalAdFormatConfig;
  popunder: GlobalAdFormatConfig;
  slots: Record<AdSlotId, AdSlotConfig>;
}
