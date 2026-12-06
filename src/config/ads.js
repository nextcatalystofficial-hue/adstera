/**
 * ============================================================================
 * ROZKETOOLS PREMIUM AD CLOUD — CENTRALIZED AD MASTER CONFIGURATION
 * File: src/config/ads.js
 * ============================================================================
 *
 * SUPPLIED ADSTERRA AD UNITS (A–J) INTEGRATED VERBATIM:
 * - Unit A (External Script)   -> formats.popunder / popunder   [DISABLED by default until verified]
 * - Unit B (Native Banner)     -> formats.native_banner         [ENABLED · single container per page]
 * - Unit C (External Script)   -> formats.social_bar / socialBar[DISABLED by default until verified]
 * - Unit D (Smartlink URL)     -> smartlinks / formats.smartlink[DISABLED by default · never auto-redirected]
 * - Unit E (468x60 Banner)     -> formats.banner_468x60         [ENABLED when width >= 468px]
 * - Unit F (300x250 Rectangle) -> formats.rectangle_300x250     [ENABLED desktop & mobile]
 * - Unit G (160x600 Skyscraper)-> formats.skyscraper_160x600    [ENABLED desktop sidebar]
 * - Unit H (160x300 Vertical)  -> formats.vertical_160x300      [ENABLED wide desktop sidebar >= 1280px]
 * - Unit I (320x50 Mobile)     -> formats.mobile_320x50         [ENABLED mobile header & footer]
 * - Unit J (728x90 Leaderboard)-> formats.leaderboard_728x90    [ENABLED desktop header & footer >= 768px]
 *
 * All supplied URLs, keys, attributes, and script contents are preserved
 * exactly without modification.
 * ============================================================================
 */

const UNIT_A_EXTERNAL_SCRIPT = `<script data-cfasync="false" src="https://abscloud.org/1/3e2c37401baca78b0e8fa89bd9d73c64"></script>`;

const UNIT_B_NATIVE_BANNER = `<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/a0e7ce94ab071c5f114723bff23b42af"></script>
<div id="container-a0e7ce94ab071c5f114723bff23b42af"></div>`;

const UNIT_C_EXTERNAL_SCRIPT = `<script data-cfasync="false" src="https://bauval.org/14/d81e6e504c1cb334721c9d793831eea3"></script>`;

const UNIT_D_SMARTLINK_URL = `https://araplhn.org/4/eb63209a538c2e92d6f7ed3405549b55`;

const UNIT_E_BANNER_468X60 = `<script>
  atOptions = {
    'key' : 'ce0e1f90c95b1ef59832c7b17a981955',
    'format' : 'iframe',
    'height' : 60,
    'width' : 468,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/ce0e1f90c95b1ef59832c7b17a981955"></script>`;

const UNIT_F_BANNER_300X250 = `<script>
  atOptions = {
    'key' : '7ed6240023ce35a95c86c7cf4a30c3be',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/7ed6240023ce35a95c86c7cf4a30c3be"></script>`;

const UNIT_G_BANNER_160X600 = `<script>
  atOptions = {
    'key' : '9dae0eae4c923f2f84f2e9a0b374dd47',
    'format' : 'iframe',
    'height' : 600,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/9dae0eae4c923f2f84f2e9a0b374dd47"></script>`;

const UNIT_H_BANNER_160X300 = `<script>
  atOptions = {
    'key' : '39c63eeebfe59cd7dca5f88e9e8f7db0',
    'format' : 'iframe',
    'height' : 300,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/39c63eeebfe59cd7dca5f88e9e8f7db0"></script>`;

const UNIT_I_BANNER_320X50 = `<script>
  atOptions = {
    'key' : '44e584c676d42f8fadebc12ca50ec469',
    'format' : 'iframe',
    'height' : 50,
    'width' : 320,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/44e584c676d42f8fadebc12ca50ec469"></script>`;

const UNIT_J_BANNER_728X90 = `<script>
  atOptions = {
    'key' : 'dfb106b123248c13b939da73722e6118',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/dfb106b123248c13b939da73722e6118"></script>`;

export const AD_MASTER_CODES = {
  brand: 'RozKeTools Premium Ad Cloud',
  globalEnabled: true,
  /** Collapse unconfigured slots cleanly on live pages; enabled slots still reserve fallback spacing on error */
  showEmptyFallback: false,
  /** Optional Google Analytics GA4 Measurement ID (e.g. G-XXXXXXXXXX) */
  googleAnalyticsId: '',
  /** Optional Google Search Console verification token */
  googleSearchConsoleToken: '',

  /**
   * --------------------------------------------------------------------------
   * 1. CENTRALIZED SMARTLINK SYSTEM — Ad Unit D (DISABLED BY DEFAULT)
   * Never automatically redirects visitors or disguises ads as navigation.
   * Enable manually inside Ad Manager only if you want sponsored offer buttons.
   * --------------------------------------------------------------------------
   */
  smartlinks: {
    enabled: false,
    mainOffer: {
      id: 'rzk_smartlink_main',
      label: 'Sponsored Offer (Unit D)',
      destinationUrl: UNIT_D_SMARTLINK_URL,
      description: 'Ad Unit D Smartlink — disabled by default; clearly labeled sponsored link when enabled.',
    },
    secondaryCta: {
      id: 'rzk_smartlink_secondary',
      label: 'Sponsored Partner Link',
      destinationUrl: UNIT_D_SMARTLINK_URL,
      description: 'Secondary Ad Unit D Smartlink CTA — disabled by default.',
    },
    contentRecommendation: {
      id: 'rzk_smartlink_recommendation',
      label: 'Explore Sponsored Partner Offer',
      destinationUrl: UNIT_D_SMARTLINK_URL,
      description: 'Optional clearly labeled sponsored recommendation using Ad Unit D (disabled by default).',
    },
    offerCards: [
      {
        id: 'rzk_offer_card_1',
        title: 'Sponsored Partner Offer',
        subtitle: 'Ad Unit D Smartlink · Opens in new tab when enabled',
        ctaLabel: 'Open Sponsored Offer',
        destinationUrl: UNIT_D_SMARTLINK_URL,
        enabled: true,
      },
      {
        id: 'rzk_offer_card_2',
        title: 'Sponsored Software & Utility Deal',
        subtitle: 'Ad Unit D Smartlink · User-initiated only',
        ctaLabel: 'View Sponsored Deal',
        destinationUrl: UNIT_D_SMARTLINK_URL,
        enabled: true,
      },
      {
        id: 'rzk_offer_card_3',
        title: 'Sponsored Creator Resource',
        subtitle: 'Ad Unit D Smartlink · Disabled by default',
        ctaLabel: 'Check Sponsored Resource',
        destinationUrl: UNIT_D_SMARTLINK_URL,
        enabled: true,
      },
    ],
  },

  /**
   * --------------------------------------------------------------------------
   * 2. EXTERNAL SCRIPT UNIT A — POPUNDER SLOT (DISABLED BY DEFAULT)
   * Exact ad format/behavior should be verified in your Adsterra dashboard
   * before enabling. Never runs automatically on page load.
   * --------------------------------------------------------------------------
   */
  popunder: {
    id: 'rzk_fmt_popunder',
    enabled: false,
    desktopEnabled: true,
    mobileEnabled: false,
    sessionFrequencyCap: 1,
    requireUserGesture: true,
    scriptUrl: '',
    code: UNIT_A_EXTERNAL_SCRIPT,
    notes:
      'Ad Unit A (External Script) is stored verbatim and DISABLED by default until its exact ad format and compliance behavior are verified in Adsterra.',
  },

  /**
   * --------------------------------------------------------------------------
   * 3. EXTERNAL SCRIPT UNIT C — SOCIAL BAR SLOT (DISABLED BY DEFAULT)
   * Exact ad format/behavior should be verified in your Adsterra dashboard
   * before enabling to avoid intrusive overlays on desktop or mobile.
   * --------------------------------------------------------------------------
   */
  socialBar: {
    id: 'rzk_fmt_social_bar',
    enabled: false,
    desktopEnabled: true,
    mobileEnabled: false,
    safeBottomPaddingPx: 64,
    dismissible: true,
    code: UNIT_C_EXTERNAL_SCRIPT,
    notes:
      'Ad Unit C (External Script) is stored verbatim and DISABLED by default until verified. Enable manually in Ad Manager if confirmed non-intrusive.',
  },

  /**
   * --------------------------------------------------------------------------
   * 4. ALL 16 AD FORMAT LIBRARY DEFINITIONS
   * Units A–J are integrated verbatim below. Units A, C, and D remain disabled
   * by default for user safety and ad-experience protection.
   * --------------------------------------------------------------------------
   */
  formats: {
    popunder: {
      id: 'rzk_fmt_popunder',
      key: 'popunder',
      name: 'Ad Unit A — External Script (Popunder)',
      dimensions: 'External Script · Disabled by Default',
      width: 'responsive',
      height: 100,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: UNIT_A_EXTERNAL_SCRIPT,
      instructions:
        'Ad Unit A stored verbatim. Kept disabled by default until verified in Adsterra. Triggers strictly on explicit user interaction when enabled.',
    },
    native_banner: {
      id: 'rzk_fmt_native_banner',
      key: 'native_banner',
      name: 'Ad Unit B — Native Banner',
      dimensions: 'Fluid Responsive Native Container',
      width: 'responsive',
      height: 170,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      code: UNIT_B_NATIVE_BANNER,
      instructions:
        'Ad Unit B integrated verbatim with single-container DOM deduplication and once-per-session script loading.',
    },
    social_bar: {
      id: 'rzk_fmt_social_bar',
      key: 'social_bar',
      name: 'Ad Unit C — External Script (Social Bar)',
      dimensions: 'External Script · Disabled by Default',
      width: 'responsive',
      height: 56,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: UNIT_C_EXTERNAL_SCRIPT,
      instructions:
        'Ad Unit C stored verbatim. Kept disabled by default until verified to prevent intrusive overlays.',
    },
    smartlink: {
      id: 'rzk_fmt_smartlink',
      key: 'smartlink',
      name: 'Ad Unit D — Smartlink',
      dimensions: 'Sponsored Offer Link · Disabled by Default',
      width: 'responsive',
      height: 100,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: true,
      code: UNIT_D_SMARTLINK_URL,
      instructions:
        'Ad Unit D URL stored verbatim in AD_MASTER_CODES.smartlinks. Disabled by default; never auto-redirects or disguises as normal navigation.',
    },
    leaderboard_728x90: {
      id: 'rzk_fmt_728x90',
      key: 'leaderboard_728x90',
      name: 'Ad Unit J — 728×90 Leaderboard',
      dimensions: '728 × 90 px',
      width: 728,
      height: 90,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: UNIT_J_BANNER_728X90,
      instructions:
        'Ad Unit J integrated verbatim inside an isolated iframe. Shown only on desktop screens with >= 728px horizontal space.',
    },
    banner_468x60: {
      id: 'rzk_fmt_468x60',
      key: 'banner_468x60',
      name: 'Ad Unit E — 468×60 Banner',
      dimensions: '468 × 60 px',
      width: 468,
      height: 60,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: UNIT_E_BANNER_468X60,
      instructions:
        'Ad Unit E integrated verbatim inside an isolated iframe. Automatically hidden when container width is below 468px.',
    },
    rectangle_300x250: {
      id: 'rzk_fmt_300x250',
      key: 'rectangle_300x250',
      name: 'Ad Unit F — 300×250 Medium Rectangle',
      dimensions: '300 × 250 px',
      width: 300,
      height: 250,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      code: UNIT_F_BANNER_300X250,
      instructions:
        'Ad Unit F integrated verbatim inside an isolated iframe. Placed between tool sections and below tool results on desktop & mobile.',
    },
    large_rectangle_336x280: {
      id: 'rzk_fmt_336x280',
      key: 'large_rectangle_336x280',
      name: '336×280 Large Rectangle',
      dimensions: '336 × 280 px',
      width: 336,
      height: 280,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '<!-- OPTIONAL: PASTE OFFICIAL ADSTERRA 336x280 SCRIPT HERE -->',
      instructions:
        'Optional unconfigured format slot. Paste a 336×280 tag and enable if you add this unit later.',
    },
    skyscraper_160x600: {
      id: 'rzk_fmt_160x600',
      key: 'skyscraper_160x600',
      name: 'Ad Unit G — 160×600 Wide Skyscraper',
      dimensions: '160 × 600 px',
      width: 160,
      height: 600,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: UNIT_G_BANNER_160X600,
      instructions:
        'Ad Unit G integrated verbatim inside an isolated iframe. Rendered in the desktop sticky sidebar rail (>= 1024px).',
    },
    vertical_160x300: {
      id: 'rzk_fmt_160x300',
      key: 'vertical_160x300',
      name: 'Ad Unit H — 160×300 Vertical Banner',
      dimensions: '160 × 300 px',
      width: 160,
      height: 300,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: UNIT_H_BANNER_160X300,
      instructions:
        'Ad Unit H integrated verbatim inside an isolated iframe. Shown in the desktop sidebar only when wide viewport space (>= 1280px) is available.',
    },
    mobile_320x50: {
      id: 'rzk_fmt_320x50',
      key: 'mobile_320x50',
      name: 'Ad Unit I — 320×50 Mobile Banner',
      dimensions: '320 × 50 px',
      width: 320,
      height: 50,
      enabled: true,
      desktopEnabled: false,
      mobileEnabled: true,
      code: UNIT_I_BANNER_320X50,
      instructions:
        'Ad Unit I integrated verbatim inside an isolated iframe. Rendered exclusively on mobile viewports (< 768px) in header and footer slots.',
    },
    half_page_300x600: {
      id: 'rzk_fmt_300x600',
      key: 'half_page_300x600',
      name: '300×600 Half Page',
      dimensions: '300 × 600 px',
      width: 300,
      height: 600,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '<!-- OPTIONAL: PASTE OFFICIAL ADSTERRA 300x600 SCRIPT HERE -->',
      instructions:
        'Optional unconfigured format slot. Paste a 300×600 tag and enable if needed.',
    },
    responsive_display: {
      id: 'rzk_fmt_responsive_display',
      key: 'responsive_display',
      name: 'Responsive Display Banner',
      dimensions: 'Fluid Responsive',
      width: 'responsive',
      height: 90,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '<!-- OPTIONAL: PASTE OFFICIAL RESPONSIVE DISPLAY SCRIPT HERE -->',
      instructions:
        'Optional unconfigured format slot for future responsive banners.',
    },
    incontent_native: {
      id: 'rzk_fmt_incontent_native',
      key: 'incontent_native',
      name: 'In-Content Native Advertisement',
      dimensions: 'Fluid In-Article Card Grid',
      width: 'responsive',
      height: 160,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '<!-- OPTIONAL: PASTE SECOND NATIVE BANNER UNIT HERE IF CREATED -->',
      instructions:
        'Optional second native format slot. Keep separate from Ad Unit B so container IDs never collide.',
    },
    sticky_bottom: {
      id: 'rzk_fmt_sticky_bottom',
      key: 'sticky_bottom',
      name: 'Sticky Bottom Advertisement',
      dimensions: 'Fixed Bottom Anchor',
      width: 'responsive',
      height: 60,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '<!-- OPTIONAL: PASTE STICKY BOTTOM BANNER SCRIPT HERE -->',
      instructions:
        'Optional bottom anchor slot. Disabled by default to preserve clean mobile viewport space.',
    },
    sidebar_ad: {
      id: 'rzk_fmt_sidebar_ad',
      key: 'sidebar_ad',
      name: 'Sidebar Advertisement',
      dimensions: '300 × 250 px Rail',
      width: 300,
      height: 250,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '<!-- OPTIONAL: PASTE DEDICATED SIDEBAR 300x250 SCRIPT HERE -->',
      instructions:
        'Optional additional sidebar format slot (desktop sidebars currently use Ad Units G 160×600 and H 160×300).',
    },
  },

  /**
   * --------------------------------------------------------------------------
   * 5. ALL CONFIGURABLE PAGE & DEVICE PLACEMENT SLOTS (UNIQUE SLOT IDS)
   * Clean, non-overlapping defaults aligned to the supplied Units A–J.
   * --------------------------------------------------------------------------
   */
  placements: {
    // --- TOP ADVERTISEMENT ZONES (HEADER: UNIT J DESKTOP 728x90 / UNIT I MOBILE 320x50) ---
    rzk_top_leaderboard_728x90: {
      id: 'rzk_top_leaderboard_728x90',
      label: 'Header 728×90 Leaderboard (Unit J · Desktop)',
      pageGroup: 'top_zones',
      location: 'Header · Desktop (>= 768px)',
      format: 'leaderboard_728x90',
      dimensions: '728 × 90 px',
      width: 728,
      height: 90,
      minViewportWidth: 768,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_top_mobile_320x50: {
      id: 'rzk_top_mobile_320x50',
      label: 'Header 320×50 Mobile Banner (Unit I · Mobile)',
      pageGroup: 'top_zones',
      location: 'Header · Mobile (< 768px)',
      format: 'mobile_320x50',
      dimensions: '320 × 50 px',
      width: 320,
      height: 50,
      enabled: true,
      desktopEnabled: false,
      mobileEnabled: true,
      code: '',
    },
    rzk_top_large_970x90: {
      id: 'rzk_top_large_970x90',
      label: 'Top 970×90 Large Leaderboard (Optional)',
      pageGroup: 'top_zones',
      location: 'Top Zone · Wide Desktop (1280px+)',
      format: 'responsive_display',
      dimensions: '970 × 90 px',
      width: 970,
      height: 90,
      minViewportWidth: 1024,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_top_native: {
      id: 'rzk_top_native',
      label: 'Top Native Banner (Optional)',
      pageGroup: 'top_zones',
      location: 'Top Zone · Native Strip',
      format: 'native_banner',
      dimensions: 'Fluid Responsive Native',
      width: 'responsive',
      height: 140,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '',
    },
    rzk_top_responsive: {
      id: 'rzk_top_responsive',
      label: 'Top Responsive Banner (Optional)',
      pageGroup: 'top_zones',
      location: 'Top Zone · Fluid Responsive',
      format: 'responsive_display',
      dimensions: 'Fluid Responsive (Auto)',
      width: 'responsive',
      height: 90,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '',
    },

    // --- HOMEPAGE PLACEMENTS (10 SLOTS) ---
    rzk_home_above_nav: {
      id: 'rzk_home_above_nav',
      label: 'Above Navigation Content (Optional)',
      pageGroup: 'homepage',
      location: 'Homepage · Above Navigation',
      format: 'responsive_display',
      dimensions: '728 × 90 px',
      width: 728,
      height: 70,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_home_below_nav: {
      id: 'rzk_home_below_nav',
      label: 'Below Navigation Banner (Optional)',
      pageGroup: 'homepage',
      location: 'Homepage · Below Navigation',
      format: 'leaderboard_728x90',
      dimensions: '728 × 90 px',
      width: 728,
      height: 90,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_home_above_hero: {
      id: 'rzk_home_above_hero',
      label: 'Above Hero Banner (Optional)',
      pageGroup: 'homepage',
      location: 'Homepage · Above Hero',
      format: 'mobile_320x50',
      dimensions: '320 × 50 px',
      width: 320,
      height: 50,
      enabled: false,
      desktopEnabled: false,
      mobileEnabled: true,
      code: '',
    },
    rzk_home_below_hero: {
      id: 'rzk_home_below_hero',
      label: 'Below Hero Native Banner (Unit B)',
      pageGroup: 'homepage',
      location: 'Homepage · Below Hero Section',
      format: 'native_banner',
      dimensions: 'Fluid Responsive Native',
      width: 'responsive',
      height: 160,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '',
    },
    rzk_home_between_hero_tools: {
      id: 'rzk_home_between_hero_tools',
      label: 'Between Hero and Tools (Optional)',
      pageGroup: 'homepage',
      location: 'Homepage · Hero → Tools',
      format: 'banner_468x60',
      dimensions: '468 × 60 px',
      width: 468,
      height: 60,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_home_between_categories: {
      id: 'rzk_home_between_categories',
      label: 'Between Tool Categories (Optional)',
      pageGroup: 'homepage',
      location: 'Homepage · Between Categories',
      format: 'incontent_native',
      dimensions: 'Fluid In-Content Native',
      width: 'responsive',
      height: 150,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '',
    },
    rzk_home_between_content: {
      id: 'rzk_home_between_content',
      label: 'Between Sections 468×60 Banner (Unit E)',
      pageGroup: 'homepage',
      location: 'Homepage · Between Sections (width >= 468px)',
      format: 'banner_468x60',
      dimensions: '468 × 60 px',
      width: 468,
      height: 60,
      minViewportWidth: 520,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_home_below_popular_tools: {
      id: 'rzk_home_below_popular_tools',
      label: 'Between Tool Sections 300×250 (Unit F)',
      pageGroup: 'homepage',
      location: 'Homepage · Below Popular Tools',
      format: 'rectangle_300x250',
      dimensions: '300 × 250 px',
      width: 300,
      height: 250,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '',
    },
    rzk_home_before_faq: {
      id: 'rzk_home_before_faq',
      label: 'Before FAQ Section (Optional)',
      pageGroup: 'homepage',
      location: 'Homepage · Before FAQ',
      format: 'banner_468x60',
      dimensions: '468 × 60 px',
      width: 468,
      height: 60,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_home_before_footer: {
      id: 'rzk_home_before_footer',
      label: 'Footer 728×90 Leaderboard (Unit J · Desktop)',
      pageGroup: 'homepage',
      location: 'Homepage · Before Footer (Desktop)',
      format: 'leaderboard_728x90',
      dimensions: '728 × 90 px',
      width: 728,
      height: 90,
      minViewportWidth: 768,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },

    // --- INDIVIDUAL TOOL PAGE PLACEMENTS (9 SLOTS) ---
    rzk_tool_below_nav: {
      id: 'rzk_tool_below_nav',
      label: 'Tool · Below Navigation (Optional)',
      pageGroup: 'tool_page',
      location: 'Tool Page · Below Navigation',
      format: 'leaderboard_728x90',
      dimensions: '728 × 90 px',
      width: 728,
      height: 90,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_tool_before_title: {
      id: 'rzk_tool_before_title',
      label: 'Tool · Before Tool Title (Optional)',
      pageGroup: 'tool_page',
      location: 'Tool Page · Above Title',
      format: 'mobile_320x50',
      dimensions: '320 × 50 px',
      width: 320,
      height: 50,
      enabled: false,
      desktopEnabled: false,
      mobileEnabled: true,
      code: '',
    },
    rzk_tool_below_desc: {
      id: 'rzk_tool_below_desc',
      label: 'Tool · Below Tool Description (Optional)',
      pageGroup: 'tool_page',
      location: 'Tool Page · Below Description',
      format: 'banner_468x60',
      dimensions: '468 × 60 px',
      width: 468,
      height: 60,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_tool_above_interface: {
      id: 'rzk_tool_above_interface',
      label: 'Tool · Above Tool Interface (Optional)',
      pageGroup: 'tool_page',
      location: 'Tool Page · Above Calculator/Processor',
      format: 'responsive_display',
      dimensions: 'Fluid Responsive',
      width: 'responsive',
      height: 70,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_tool_below_results: {
      id: 'rzk_tool_below_results',
      label: 'Tool · Below Tool Results 300×250 (Unit F)',
      pageGroup: 'tool_page',
      location: 'Tool Page · Below Calculation/File Results',
      format: 'rectangle_300x250',
      dimensions: '300 × 250 px',
      width: 300,
      height: 250,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '',
    },
    rzk_tool_between_instructions: {
      id: 'rzk_tool_between_instructions',
      label: 'Tool · Between Instructions 468×60 (Unit E)',
      pageGroup: 'tool_page',
      location: 'Tool Page · Instructions Section (width >= 468px)',
      format: 'banner_468x60',
      dimensions: '468 × 60 px',
      width: 468,
      height: 60,
      minViewportWidth: 520,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_tool_between_related: {
      id: 'rzk_tool_between_related',
      label: 'Tool · Before Related Tools Native (Unit B)',
      pageGroup: 'tool_page',
      location: 'Tool Page · Above Related Tools',
      format: 'native_banner',
      dimensions: 'Fluid Responsive Native',
      width: 'responsive',
      height: 160,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '',
    },
    rzk_tool_before_faq: {
      id: 'rzk_tool_before_faq',
      label: 'Tool · Before FAQ (Optional)',
      pageGroup: 'tool_page',
      location: 'Tool Page · Before FAQ',
      format: 'banner_468x60',
      dimensions: '468 × 60 px',
      width: 468,
      height: 60,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_tool_before_footer: {
      id: 'rzk_tool_before_footer',
      label: 'Tool · Before Footer 728×90 (Unit J · Desktop)',
      pageGroup: 'tool_page',
      location: 'Tool Page · Before Footer (Desktop)',
      format: 'leaderboard_728x90',
      dimensions: '728 × 90 px',
      width: 728,
      height: 90,
      minViewportWidth: 768,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },

    // --- BLOG PAGE PLACEMENTS (6 SLOTS) ---
    rzk_blog_below_title: {
      id: 'rzk_blog_below_title',
      label: 'Blog · Below Article Title (Optional)',
      pageGroup: 'blog_page',
      location: 'Blog · Below Title',
      format: 'banner_468x60',
      dimensions: '468 × 60 px',
      width: 468,
      height: 60,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_blog_after_intro: {
      id: 'rzk_blog_after_intro',
      label: 'Blog · After Intro 468×60 (Unit E)',
      pageGroup: 'blog_page',
      location: 'Blog · After Intro Paragraph',
      format: 'banner_468x60',
      dimensions: '468 × 60 px',
      width: 468,
      height: 60,
      minViewportWidth: 520,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_blog_between_sections: {
      id: 'rzk_blog_between_sections',
      label: 'Blog · Between Sections 300×250 (Unit F)',
      pageGroup: 'blog_page',
      location: 'Blog · Mid-Article',
      format: 'rectangle_300x250',
      dimensions: '300 × 250 px',
      width: 300,
      height: 250,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '',
    },
    rzk_blog_after_content: {
      id: 'rzk_blog_after_content',
      label: 'Blog · After Article Content (Optional)',
      pageGroup: 'blog_page',
      location: 'Blog · End of Article',
      format: 'large_rectangle_336x280',
      dimensions: '336 × 280 px',
      width: 336,
      height: 280,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_blog_before_related: {
      id: 'rzk_blog_before_related',
      label: 'Blog · Before Related Native (Unit B)',
      pageGroup: 'blog_page',
      location: 'Blog · Before Related',
      format: 'native_banner',
      dimensions: 'Fluid Responsive Native',
      width: 'responsive',
      height: 160,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: true,
      code: '',
    },
    rzk_blog_before_footer: {
      id: 'rzk_blog_before_footer',
      label: 'Blog · Before Footer 728×90 (Unit J · Desktop)',
      pageGroup: 'blog_page',
      location: 'Blog · Pre-Footer (Desktop)',
      format: 'leaderboard_728x90',
      dimensions: '728 × 90 px',
      width: 728,
      height: 90,
      minViewportWidth: 768,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },

    // --- DESKTOP SIDEBAR PLACEMENTS (4 SLOTS) ---
    rzk_desk_left_sidebar: {
      id: 'rzk_desk_left_sidebar',
      label: 'Desktop · Left Sidebar Rail (Optional)',
      pageGroup: 'desktop_sidebar',
      location: 'Desktop · Left Sidebar (1440px)',
      format: 'vertical_160x300',
      dimensions: '160 × 300 px',
      width: 160,
      height: 300,
      minViewportWidth: 1440,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_desk_right_sidebar: {
      id: 'rzk_desk_right_sidebar',
      label: 'Desktop · Sidebar 160×300 Banner (Unit H)',
      pageGroup: 'desktop_sidebar',
      location: 'Desktop · Right Sidebar (xl >= 1280px)',
      format: 'vertical_160x300',
      dimensions: '160 × 300 px',
      width: 160,
      height: 300,
      minViewportWidth: 1280,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_desk_sticky_sidebar: {
      id: 'rzk_desk_sticky_sidebar',
      label: 'Desktop · Sticky 160×600 Skyscraper (Unit G)',
      pageGroup: 'desktop_sidebar',
      location: 'Desktop · Sticky Rail (lg >= 1024px)',
      format: 'skyscraper_160x600',
      dimensions: '160 × 600 px',
      width: 160,
      height: 600,
      minViewportWidth: 1024,
      enabled: true,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },
    rzk_desk_extra_rectangles: {
      id: 'rzk_desk_extra_rectangles',
      label: 'Desktop · Additional Sidebar Half-Page (Optional)',
      pageGroup: 'desktop_sidebar',
      location: 'Desktop · Lower Sidebar',
      format: 'half_page_300x600',
      dimensions: '300 × 600 px',
      width: 300,
      height: 600,
      minViewportWidth: 1280,
      enabled: false,
      desktopEnabled: true,
      mobileEnabled: false,
      code: '',
    },

    // --- MOBILE-SPECIFIC PLACEMENTS (5 SLOTS) ---
    rzk_mob_below_nav: {
      id: 'rzk_mob_below_nav',
      label: 'Mobile · Below Navigation (Optional)',
      pageGroup: 'mobile',
      location: 'Mobile (<768px) · Below Nav',
      format: 'mobile_320x50',
      dimensions: '320 × 50 px',
      width: 320,
      height: 50,
      enabled: false,
      desktopEnabled: false,
      mobileEnabled: true,
      code: '',
    },
    rzk_mob_between_content: {
      id: 'rzk_mob_between_content',
      label: 'Mobile · Between Sections 300×250 (Unit F)',
      pageGroup: 'mobile',
      location: 'Mobile (<768px) · Mid-Page',
      format: 'rectangle_300x250',
      dimensions: '300 × 250 px',
      width: 300,
      height: 250,
      enabled: true,
      desktopEnabled: false,
      mobileEnabled: true,
      code: '',
    },
    rzk_mob_below_results: {
      id: 'rzk_mob_below_results',
      label: 'Mobile · Below Tool Results Extra (Optional)',
      pageGroup: 'mobile',
      location: 'Mobile (<768px) · Post-Result',
      format: 'rectangle_300x250',
      dimensions: '300 × 250 px',
      width: 300,
      height: 250,
      enabled: false,
      desktopEnabled: false,
      mobileEnabled: true,
      code: '',
    },
    rzk_mob_before_related: {
      id: 'rzk_mob_before_related',
      label: 'Mobile · Before Related Content (Optional)',
      pageGroup: 'mobile',
      location: 'Mobile (<768px) · Above Related',
      format: 'incontent_native',
      dimensions: 'Fluid Mobile Native',
      width: 'responsive',
      height: 150,
      enabled: false,
      desktopEnabled: false,
      mobileEnabled: true,
      code: '',
    },
    rzk_mob_before_footer: {
      id: 'rzk_mob_before_footer',
      label: 'Mobile · Footer 320×50 Banner (Unit I)',
      pageGroup: 'mobile',
      location: 'Mobile (<768px) · Pre-Footer',
      format: 'mobile_320x50',
      dimensions: '320 × 50 px',
      width: 320,
      height: 50,
      enabled: true,
      desktopEnabled: false,
      mobileEnabled: true,
      code: '',
    },
  },
};

export const FORMAT_KEYS = Object.keys(AD_MASTER_CODES.formats);
export const PLACEMENT_KEYS = Object.keys(AD_MASTER_CODES.placements);

export const PLACEMENT_GROUP_LABELS = {
  top_zones: 'Top Advertisement Zones (5)',
  homepage: 'Homepage Placements (10)',
  tool_page: 'Individual Tool Pages (9)',
  blog_page: 'Blog & Tutorial Pages (6)',
  desktop_sidebar: 'Desktop Sidebar Rails (4)',
  mobile: 'Mobile-Specific Placements (5)',
};
