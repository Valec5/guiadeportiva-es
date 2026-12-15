// Single source for article categories: label and archive URL.
export const CATEGORIES = {
  running: { label: 'Running', href: '/running/' },
  'otros-deportes': { label: 'Otros deportes', href: '/otros-deportes/' },
  comparativas: { label: 'Comparativas', href: '/comparativas/' },
} as const;

export type CategorySlug = keyof typeof CATEGORIES;
export const CATEGORY_SLUGS = Object.keys(CATEGORIES) as [CategorySlug, ...CategorySlug[]];
export const categoryLabel = (c: CategorySlug) => CATEGORIES[c].label;
export const categoryHref = (c: CategorySlug) => CATEGORIES[c].href;
