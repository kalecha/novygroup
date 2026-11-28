import type { LucideIcon } from 'lucide-react'
import {
  Home,
  Briefcase,
  BarChart3,
  Folder,
  CreditCard,
  Building2,
  Code,
  Settings,
  Search,
  TrendingUp,
  Server,
  Target,
  Store,
  FileText,
  Users,
  Sparkles,
  Rocket,
  Globe,
  Wrench,
  ShieldCheck,
  Zap,
  Star,
  Mail,
  Phone,
  CheckCircle2,
} from 'lucide-react'

import type { IconName } from './iconNames'

// TypeScript guarantees this object covers every name in ICON_NAMES.
export const iconMap: Record<IconName, LucideIcon> = {
  // top-level nav
  home: Home,
  briefcase: Briefcase,
  chart: BarChart3,
  folder: Folder,
  creditCard: CreditCard,
  building: Building2,

  // services
  code: Code,
  settings: Settings,
  search: Search,
  trendingUp: TrendingUp,
  server: Server,
  target: Target,

  // industries
  storefront: Store,

  // company
  fileText: FileText,
  users: Users,

  // extras
  sparkles: Sparkles,
  rocket: Rocket,
  globe: Globe,
  wrench: Wrench,
  shield: ShieldCheck,
  zap: Zap,
  star: Star,
  mail: Mail,
  phone: Phone,
  check: CheckCircle2,
}
