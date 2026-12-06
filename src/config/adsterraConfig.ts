import { AdSlotId, AdsterraSettings } from '../types';

/**
 * ============================================================================
 * ROZKETOOLS CENTRALIZED ADSTERRA MONETIZATION CONFIGURATION
 * ============================================================================
 * IMPORTANT PUBLISHER NOTES:
 * 1. Never fabricate Adsterra Zone IDs or publisher scripts.
 * 2. Obtain official ad tags exclusively from your verified Adsterra Publisher
 *    Dashboard after your domain is approved.
 * 3. Paste your official scripts either here in `DEFAULT_ADSTERRA_SETTINGS`
 *    before deploying, OR manage them without coding via `/ad-manager`
 *    (export JSON and update this file for permanent production deployment).
 * 4. Keep ad containers height-stabilized (`minHeightDesktop` / `minHeightMobile`)
 *    to preserve Core Web Vitals (zero CLS) and avoid accidental clicks.
 * ============================================================================
 */

export const DEFAULT_ADSTERRA_SETTINGS: AdsterraSettings = {
  globalAdsEnabled: true,
  showSlotPlaceholdersWhenEmpty: true,
  // Placeholder: Replace with your official Adsterra Publisher reference if needed
  publisherIdPlaceholder: '',
  // Placeholder: Replace with your GA4 Measurement ID (e.g., G-XXXXXXXXXX)
  googleAnalyticsId: '',
  // Placeholder: Replace with your Google Search Console verification token
  googleSearchConsoleToken: '',

  socialBar: {
    enabled: false, // Enable only after pasting your official Adsterra Social Bar script URL
    desktopEnabled: true,
    mobileEnabled: true,
    frequencyCapPerSession: 1,
    delaySeconds: 12,
    // Official Adsterra Social Bar script URL placeholder:
    // e.g. //plXXXXXXXX.effectivegatecpm.com/xx/xx/xx/xxxxxxxxxxxxxxxx.js
    scriptUrl: '',
    notes:
      'Social Bar loads asynchronously after user dwell time so it never blocks tool interaction or initial Core Web Vitals.',
  },

  popunder: {
    enabled: false, // Disabled by default to preserve strong organic UX; enable carefully with strict frequency cap
    desktopEnabled: true,
    mobileEnabled: false,
    frequencyCapPerSession: 1,
    delaySeconds: 20,
    // Official Adsterra Popunder script URL placeholder:
    scriptUrl: '',
    notes:
      'Use strict frequency limits (max 1 per session) and monitor bounce rate in Google Analytics before enabling on mobile.',
  },

  slots: {
    rzk_below_nav: {
      id: 'rzk_below_nav',
      name: 'Below Navigation Leaderboard',
      locationDescription: 'High-visibility horizontal placement directly below the primary navigation bar.',
      format: 'display_banner',
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      desktopSize: '728x90',
      mobileSize: '320x50',
      minHeightDesktop: 90,
      minHeightMobile: 50,
      lazyLoad: false,
      zoneKey: '',
      scriptSnippet:
        '<!-- Paste official Adsterra 728x90 (Desktop) / 320x50 (Mobile) Banner invocation code here -->',
    },
    rzk_below_hero: {
      id: 'rzk_below_hero',
      name: 'Below Homepage Hero Banner',
      locationDescription: 'Positioned cleanly between the homepage hero search area and Popular Tools grid.',
      format: 'display_banner',
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      desktopSize: '728x90',
      mobileSize: '320x100',
      minHeightDesktop: 90,
      minHeightMobile: 100,
      lazyLoad: true,
      zoneKey: '',
      scriptSnippet: '<!-- Paste official Adsterra Below-Hero Display Banner code here -->',
    },
    rzk_between_tools: {
      id: 'rzk_between_tools',
      name: 'Between Popular Tool Sections',
      locationDescription: 'Responsive Native Banner separating Popular Tools from Trending & Category directories.',
      format: 'native_banner',
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      desktopSize: 'Responsive Native (4x1)',
      mobileSize: 'Responsive Native (2x2)',
      minHeightDesktop: 160,
      minHeightMobile: 220,
      lazyLoad: true,
      zoneKey: '',
      scriptSnippet: '<!-- Paste official Adsterra Native Banner container + invoke.js snippet here -->',
    },
    rzk_between_content: {
      id: 'rzk_between_content',
      name: 'Between Long-Form Content Sections',
      locationDescription: 'Placed between Category Guides / Tutorials and Why Choose RozKeTools / FAQ.',
      format: 'native_banner',
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      desktopSize: 'Responsive Native',
      mobileSize: '300x250',
      minHeightDesktop: 150,
      minHeightMobile: 250,
      lazyLoad: true,
      zoneKey: '',
      scriptSnippet: '<!-- Paste official Adsterra Native or 300x250 Banner code here -->',
    },
    rzk_below_calc_result: {
      id: 'rzk_below_calc_result',
      name: 'Below Calculator & Text Results',
      locationDescription: 'High-engagement slot rendered with safe padding below tool calculation outputs.',
      format: 'display_banner',
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      desktopSize: '728x90 / 468x60',
      mobileSize: '300x250',
      minHeightDesktop: 90,
      minHeightMobile: 250,
      lazyLoad: true,
      zoneKey: '',
      scriptSnippet: '<!-- Paste official Adsterra Post-Result Display Banner code here -->',
    },
    rzk_below_image_result: {
      id: 'rzk_below_image_result',
      name: 'Below Image & PDF Processing Results',
      locationDescription: 'Clearly separated below image/PDF download controls to prevent accidental clicks.',
      format: 'native_banner',
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      desktopSize: 'Responsive Native / 728x90',
      mobileSize: '300x250',
      minHeightDesktop: 120,
      minHeightMobile: 250,
      lazyLoad: true,
      zoneKey: '',
      scriptSnippet: '<!-- Paste official Adsterra Image/PDF Result Native or Banner code here -->',
    },
    rzk_in_article: {
      id: 'rzk_in_article',
      name: 'In-Article Tutorial Placement',
      locationDescription: 'Mid-article native unit placed naturally between tutorial sections on blog posts.',
      format: 'native_banner',
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      desktopSize: 'Responsive Native',
      mobileSize: '300x250',
      minHeightDesktop: 160,
      minHeightMobile: 250,
      lazyLoad: true,
      zoneKey: '',
      scriptSnippet: '<!-- Paste official Adsterra In-Article Native Banner code here -->',
    },
    rzk_before_footer: {
      id: 'rzk_before_footer',
      name: 'Before Footer Banner',
      locationDescription: 'Full-width horizontal container directly above the website footer across pages.',
      format: 'display_banner',
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      desktopSize: '728x90',
      mobileSize: '320x50',
      minHeightDesktop: 90,
      minHeightMobile: 50,
      lazyLoad: true,
      zoneKey: '',
      scriptSnippet: '<!-- Paste official Adsterra Pre-Footer Banner code here -->',
    },
    rzk_desktop_sidebar: {
      id: 'rzk_desktop_sidebar',
      name: 'Desktop-Only Sticky Sidebar',
      locationDescription: 'Visible strictly on desktop screens (lg+) alongside tool workspaces and blog articles.',
      format: 'display_banner',
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      desktopSize: '300x250 / 160x600',
      mobileSize: 'Disabled on Mobile',
      minHeightDesktop: 250,
      minHeightMobile: 0,
      lazyLoad: true,
      zoneKey: '',
      scriptSnippet: '<!-- Paste official Adsterra 300x250 or 160x600 Sidebar code here -->',
    },
    rzk_responsive_infeed: {
      id: 'rzk_responsive_infeed',
      name: 'Responsive Directory In-Feed Unit',
      locationDescription: 'Displayed inside the All Tools directory and category filter pages for high-intent browsers.',
      format: 'native_banner',
      enabled: false, // Off by default for Balanced density; toggle on during A/B RPM tests
      desktopEnabled: true,
      mobileEnabled: true,
      desktopSize: 'Responsive Native',
      mobileSize: '320x100',
      minHeightDesktop: 120,
      minHeightMobile: 100,
      lazyLoad: true,
      zoneKey: '',
      scriptSnippet: '<!-- Paste official Adsterra In-Feed Native Banner code here -->',
    },
  },
};

export const AD_DENSITY_PRESETS: Record<
  'conservative' | 'balanced' | 'growth',
  {
    label: string;
    summary: string;
    enabledSlots: AdSlotId[];
  }
> = {
  conservative: {
    label: 'High-UX / Conservative',
    summary: 'Fewest ad units for maximum page speed and returning-user loyalty during early SEO growth.',
    enabledSlots: ['rzk_below_hero', 'rzk_below_calc_result', 'rzk_below_image_result', 'rzk_desktop_sidebar', 'rzk_before_footer'],
  },
  balanced: {
    label: 'Balanced Sustainable RPM (Recommended)',
    summary: 'Optimal mix of above-the-fold, post-result, native in-content, and desktop sidebar units.',
    enabledSlots: [
      'rzk_below_nav',
      'rzk_below_hero',
      'rzk_between_tools',
      'rzk_between_content',
      'rzk_below_calc_result',
      'rzk_below_image_result',
      'rzk_in_article',
      'rzk_desktop_sidebar',
      'rzk_before_footer',
    ],
  },
  growth: {
    label: 'Full Coverage (A/B Testing)',
    summary: 'Enables all 10 responsive placements for structured RPM vs. bounce-rate comparison testing.',
    enabledSlots: [
      'rzk_below_nav',
      'rzk_below_hero',
      'rzk_between_tools',
      'rzk_between_content',
      'rzk_below_calc_result',
      'rzk_below_image_result',
      'rzk_in_article',
      'rzk_before_footer',
      'rzk_desktop_sidebar',
      'rzk_responsive_infeed',
    ],
  },
};
