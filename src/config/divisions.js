// Division manifests & branding config reusing existing brand assets.
// Each division owns an independent preloading queue so we never waste bandwidth
// downloading the other division's assets before revealing its page.

export const DIVISIONS = {
  tableware: {
    id: 'tableware',
    name: 'Notch Tableware',
    shortLabel: 'TABLEWARE',
    tagline: '100% Sugarcane Bagasse Molded Tableware',
    description: 'Plastic-free plates, clamshells, meal trays, bowls & export packaging.',
    route: '/tableware',
    logo: '/assets/homepage2/notch_logo.png',
    previewImage: '/assets/homepage2/bestseller_plates.webp',
    theme: {
      bg: '#F4EFE6',
      bgHex: '#F4EFE6',
      textPrimary: '#19241C',
      textSecondary: '#4E5C53',
      accent: '#cd9922',
      accentAlt: '#28543E',
      barTrack: 'rgba(25, 36, 28, 0.12)',
      barFill: '#28543E',
      isDark: false,
    },
    fonts: [
      '400 16px Outfit',
      '600 16px Outfit',
      '700 16px Outfit',
      '800 16px Outfit',
      '400 16px "Plus Jakarta Sans"',
      '500 16px "Plus Jakarta Sans"',
      '600 16px "Plus Jakarta Sans"',
      '500 24px "Cormorant Garamond"',
    ],
    // Preload all Notch Tableware page chunks (Home, Products, About Us & Globe) during loading
    moduleLoader: () => Promise.all([
      import('../pages/HomePage2'),
      import('../pages/CatalogPage2'),
      import('../pages/AboutUsPage'),
      import('../components/CobeGlobe'),
      import('../components/BrochureEmailModal'),
    ]),
    dataUrls: [
      { url: '/data/catalog.json', weight: 4 },
    ],
    // All Notch Tableware images across /homepage-2, /products-2, and /about
    // Ordered priority-first (above-the-fold -> sections -> About Us -> Catalog grid -> hover views)
    // and weighted proportionally to real byte sizes.
    assets: [
      // Header, footer, certifications & partner logos
      { url: '/assets/homepage2/notch_logo.png', weight: 1 },
      { url: '/assets/homepage2/logo_footer.png', weight: 1 },
      { url: '/assets/homepage2/cert_iso14001.svg', weight: 1 },
      { url: '/assets/homepage2/cert_iso9001.svg', weight: 1 },
      { url: '/assets/homepage2/cert_sedex_clean.png', weight: 1 },
      { url: '/assets/homepage2/cert_sgs_clean.png', weight: 1 },
      { url: '/assets/partners/haldirams_transparent.png', weight: 1 },

      // Desktop 10-card Hero Mosaic (also used as product views in /products)
      { url: '/assets/products2/catalog/antilock_oval_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/antilock_round_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_5cp_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/clamshell_reg_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_3cp_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/plate_round_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_8cp_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/bowl_round_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/clamshell_3cp_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_5cp_alt_2.webp', weight: 1 },

      // Home: Most Exported Products & Who We Supply
      { url: '/assets/homepage2/glance_plates_bowls.webp', weight: 3 },
      { url: '/assets/homepage2/glance_meal_trays.webp', weight: 3 },
      { url: '/assets/homepage2/glance_compartment_plates.webp', weight: 3 },
      { url: '/assets/products2/catalog/antilock_rect_2.webp', weight: 1 },
      { url: '/assets/homepage2/bestseller_bowls.webp', weight: 4 },
      { url: '/assets/homepage2/bestseller_plates.webp', weight: 4 },
      { url: '/assets/homepage2/bestseller_trays.webp', weight: 4 },
      { url: '/assets/homepage2/bestseller_compartment.webp', weight: 4 },
      { url: '/assets/who_we_supply/airlines.webp', weight: 1 },
      { url: '/assets/who_we_supply/qsr_takeout.webp', weight: 2 },
      { url: '/assets/who_we_supply/hospitality.webp', weight: 3 },
      { url: '/assets/who_we_supply/catering.webp', weight: 5 },
      { url: '/assets/who_we_supply/restaurants.webp', weight: 7 },
      { url: '/assets/who_we_supply/distribution.webp', weight: 10 },

      // About Us (/about): Banner, Mission photo & Team portraits
      { url: '/assets/homepage2/who_sugarcane.webp', weight: 1 },
      { url: '/assets/homepage2/about_purpose.webp', weight: 2 },
      { url: '/assets/homepage2/team_1.webp', weight: 3 },
      { url: '/assets/homepage2/team_2.webp', weight: 3 },
      { url: '/assets/homepage2/team_3.webp', weight: 3 },

      // Products (/products): Primary card thumbnails (no food) & lids
      { url: '/assets/products2/missing_image.svg', weight: 1 },
      { url: '/assets/products2/catalog/antilock_oval_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/antilock_rect_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/antilock_oval_lid.webp', weight: 1 },
      { url: '/assets/products2/catalog/antilock_rect_lid.webp', weight: 1 },
      { url: '/assets/products2/catalog/antilock_round_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/antilock_round_container_lid.webp', weight: 1 },
      { url: '/assets/products2/catalog/dipcup_1oz_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/dipcup_2oz_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/dipcup_lid.webp', weight: 1 },
      { url: '/assets/products2/catalog/6X6_clamshell_reg_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/8X8_clamshell_reg_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/9X9_clamshell_reg_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/clamshell_3cp_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_3cp_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_5cp_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_5cp_school_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_8cp_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_3cp_lid.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_4cp_lid.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_5cp_lid.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_8cp_lid.webp', weight: 1 },
      { url: '/assets/products2/catalog/tray_1d_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/tray_2d_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/tray_3d_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/tray_4d_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/tray_oval_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/bowl_square_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/180_ML_Bowl_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/240_ML_Bowl_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/bowl_round_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/plate_6in_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/plate_7in_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/plate_8in_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/plate_round_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/plate_square_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/plate_big_1.webp', weight: 1 },

      // Products (/products): Alternate hover (food) & modal gallery images
      { url: '/assets/products2/catalog/plate_6in_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/plate_7in_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/plate_8in_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/plate_11in_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/antilock_rect_750_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/antilock_rect_1000_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/6X6_clamshell_reg_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/8X8_clamshell_reg_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/9X9_clamshell_reg_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/180_ML_Bowl_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/240_ML_Bowl_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/bowl_12oz_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/dipcup_1oz_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/dipcup_2oz_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_5cp_alt_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_4cp_1.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_4cp_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/meal_5cp_school_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/tray_1d_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/tray_2d_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/tray_3d_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/tray_4d_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/tray_oval_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/bowl_square_2.webp', weight: 1 },
      { url: '/assets/products2/catalog/plate_square_2.webp', weight: 1 },
    ],
    // Home & About Us videos preloaded into RAM Blob URLs for instant 0ms playback
    videos: [
      { url: '/assets/homepage2/showcase_video.mp4', weight: 20 },
      { url: '/assets/homepage2/facility_video.mp4', weight: 28 },
      { url: '/assets/homepage2/about_focus.mp4', weight: 48 },
    ],
    backgroundAssets: [],
  },

  hygiene: {
    id: 'hygiene',
    name: 'Notch Hygiene',
    shortLabel: 'HYGIENE',
    tagline: 'Ultra-Soft, Plant-Based Single-Use Virgin Towels',
    description: 'Dermatologically safe, biodegradable facial & hospitality bath towels.',
    route: '/hygiene',
    logo: '/assets/hygiene/hygiene_logo.png',
    previewImage: '/assets/hygiene/landing_hygiene_bg.webp',
    theme: {
      bg: '#EAEEF1',
      bgHex: '#EAEEF1',
      textPrimary: '#3A1C0F',
      textSecondary: '#4A5559',
      accent: '#91593A',
      accentAlt: '#3A1C0F',
      barTrack: 'rgba(58, 28, 15, 0.14)',
      barFill: '#3A1C0F',
      isDark: false,
    },
    fonts: [
      '400 16px Outfit',
      '500 16px Outfit',
      '600 16px Outfit',
      '500 24px "Cormorant Garamond"',
      '400 16px "Plus Jakarta Sans"',
      '500 16px "Plus Jakarta Sans"',
      '600 16px "Plus Jakarta Sans"',
    ],
    moduleLoader: () => import('../pages/HygienePage'),
    dataUrls: [],
    assets: [
      { url: '/assets/hygiene/hygiene_logo.png', weight: 3 },
      { url: '/assets/homepage2/notch_logo.png', weight: 3 },
      { url: '/assets/homepage2/logo_footer.png', weight: 2 },
      { url: '/assets/hygiene/hero_desktop_poster.jpg', weight: 3 },
      { url: '/assets/hygiene/hero_mobile_poster.jpg', weight: 3 },
      { url: '/assets/hygiene/disposable_hand_towel.jpg?v=3', weight: 8 },
      { url: '/assets/hygiene/disposable_hand_towel_2.jpg?v=3', weight: 12 },
      { url: '/assets/hygiene/disposable_bath_towel_1.jpg?v=3', weight: 12 },
      { url: '/assets/hygiene/disposable_bath_towel_2.jpg?v=3', weight: 14 },
      { url: '/assets/hygiene/env_spa.jpg?v=3', weight: 10 },
      { url: '/assets/hygiene/env_hotel.jpg?v=3', weight: 10 },
      { url: '/assets/hygiene/env_salon.jpg?v=3', weight: 10 },
      { url: '/assets/hygiene/env_fitness.jpg?v=3', weight: 10 },
      { url: '/assets/hygiene/wholesale_kraft_pouch.jpg', weight: 10 },
      { url: '/assets/hygiene/women_packaging_team.jpg?v=2', weight: 12 },
      { url: '/assets/hygiene/towel_strength.gif', weight: 18 },
    ],
    // Hero & section videos preloaded into RAM Blob URLs for instant 0ms playback
    videos: [
      { url: '/assets/hygiene/hero_desktop.mp4?v=5', weight: 52, media: '(min-width: 768px)' },
      { url: '/assets/hygiene/hero_mobile.mp4?v=5', weight: 52, media: '(max-width: 767px)' },
      { url: '/assets/hygiene/cleaner_way_face.mp4?v=5', weight: 36 },
    ],
    backgroundAssets: [],
  },
};

export function getDivisionForPath(path) {
  if (
    path === '/tableware' ||
    path === '/homepage-2' ||
    path === '/homepage2' ||
    path === '/home2' ||
    path === '/home-2' ||
    path === '/products' ||
    path === '/products-2' ||
    path === '/products2' ||
    path === '/catalog-2' ||
    path === '/catalog2' ||
    path === '/about' ||
    path === '/about-us'
  ) {
    return 'tableware';
  }
  if (path === '/hygiene' || path === '/hygiene-products') {
    return 'hygiene';
  }
  return null;
}
