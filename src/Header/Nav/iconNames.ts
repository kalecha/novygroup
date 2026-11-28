// Plain strings only. Safe to import from the server-side Payload config.
// Every value here MUST have a matching key in ./icons.ts (TS enforces it).
export const ICON_NAMES = [
  // top-level nav icons (Home, Services, Industries, Our Work, Pricing, Company)
  'home',
  'briefcase',
  'chart',
  'folder',
  'creditCard',
  'building',

  // Services mega menu
  'code',
  'settings',
  'search',
  'trendingUp',
  'server',
  'target',

  // Industries mega menu
  'storefront',

  // Company mega menu
  'fileText',
  'users',

  // extras you may want later
  'sparkles',
  'rocket',
  'globe',
  'wrench',
  'shield',
  'zap',
  'star',
  'mail',
  'phone',
  'check',
] as const

export type IconName = (typeof ICON_NAMES)[number]
