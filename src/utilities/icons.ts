import React from 'react'
import {
  ArrowUpRight,
  Boxes,
  Briefcase,
  Brush,
  Code2,
  Compass,
  Database,
  Gauge,
  Globe2,
  Hammer,
  Handshake,
  Layers,
  LayoutGrid,
  Lightbulb,
  LineChart,
  Megaphone,
  Monitor,
  Palette,
  PenTool,
  Rocket,
  Search,
  Server,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Target,
  TrendingUp,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'

/**
 * Curated set of Lucide icons available to editors in the CMS.
 * Keep this list small — importing all of Lucide bloats the bundle.
 * To add more: import the icon above, add it to ICON_MAP below, then
 * add the same key to ICON_OPTIONS. Both must stay in sync.
 */
export const ICON_MAP: Record<string, LucideIcon> = {
  arrowUpRight: ArrowUpRight,
  boxes: Boxes,
  briefcase: Briefcase,
  brush: Brush,
  code: Code2,
  compass: Compass,
  database: Database,
  gauge: Gauge,
  globe: Globe2,
  hammer: Hammer,
  handshake: Handshake,
  layers: Layers,
  layoutGrid: LayoutGrid,
  lightbulb: Lightbulb,
  lineChart: LineChart,
  megaphone: Megaphone,
  monitor: Monitor,
  palette: Palette,
  penTool: PenTool,
  rocket: Rocket,
  search: Search,
  server: Server,
  settings: Settings2,
  shield: ShieldCheck,
  shoppingCart: ShoppingCart,
  sparkles: Sparkles,
  target: Target,
  trendingUp: TrendingUp,
  wrench: Wrench,
  zap: Zap,
}

/** Options array for Payload `select` fields. Derived from ICON_MAP. */
export const ICON_OPTIONS = Object.keys(ICON_MAP).map((value) => ({
  label: value
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (s) => s.toUpperCase())
    .trim(),
  value,
}))

/** Safe lookup with fallback so a deleted/renamed key never crashes the page. */
export function getIcon(name?: string | null): LucideIcon | null {
  if (!name) return null
  return ICON_MAP[name] ?? null
}

/** Helper to render a dynamic icon safely without triggering react-hooks/static-components */
export function renderIcon(
  name?: string | null,
  props?: { className?: string; strokeWidth?: number },
): React.ReactNode {
  const Icon = getIcon(name)
  if (!Icon) return null
  return React.createElement(Icon, props)
}
