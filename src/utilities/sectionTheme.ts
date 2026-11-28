export type BackgroundColor = 'black' | 'charcoal' | 'cream' | 'white' | 'orange'

export interface SectionTheme {
  sectionBg: string
  textColor: string
  subtextColor: string
  cardBg: string
  borderColor: string
  cardBorder: string
  accentColor: string
  amberColor: string
  isLight: boolean
}

export function getSectionTheme(bg?: string | null): SectionTheme {
  const mode = (bg || 'black') as BackgroundColor

  switch (mode) {
    case 'charcoal':
      return {
        sectionBg: 'bg-[#1C1C1C]',
        textColor: 'text-white',
        subtextColor: 'text-[#A8A8A8]',
        cardBg: 'bg-[#0A0A0A]',
        borderColor: 'border-[#2E2E2E]',
        cardBorder: 'border-[#2E2E2E]',
        accentColor: 'text-[#E85400]',
        amberColor: 'text-[#C47015]',
        isLight: false,
      }
    case 'cream':
      return {
        sectionBg: 'bg-[#FFF4EC]',
        textColor: 'text-[#0A0A0A]',
        subtextColor: 'text-[#4A4A4A]',
        cardBg: 'bg-white',
        borderColor: 'border-[#E6D5C7]',
        cardBorder: 'border-[#E6D5C7]',
        accentColor: 'text-[#E85400]',
        amberColor: 'text-[#C47015]',
        isLight: true,
      }
    case 'white':
      return {
        sectionBg: 'bg-white',
        textColor: 'text-[#0A0A0A]',
        subtextColor: 'text-[#555555]',
        cardBg: 'bg-[#FFF4EC]',
        borderColor: 'border-[#EAEAEA]',
        cardBorder: 'border-[#EAEAEA]',
        accentColor: 'text-[#E85400]',
        amberColor: 'text-[#C47015]',
        isLight: true,
      }
    case 'orange':
      return {
        sectionBg: 'bg-[#E85400]',
        textColor: 'text-white',
        subtextColor: 'text-[#FFF4EC]',
        cardBg: 'bg-[#0A0A0A]',
        borderColor: 'border-white/20',
        cardBorder: 'border-[#2E2E2E]',
        accentColor: 'text-[#FFF4EC]',
        amberColor: 'text-[#FFD5A3]',
        isLight: false,
      }
    case 'black':
    default:
      return {
        sectionBg: 'bg-[#0A0A0A]',
        textColor: 'text-white',
        subtextColor: 'text-[#A8A8A8]',
        cardBg: 'bg-[#1C1C1C]',
        borderColor: 'border-[#1C1C1C]',
        cardBorder: 'border-[#2E2E2E]',
        accentColor: 'text-[#E85400]',
        amberColor: 'text-[#C47015]',
        isLight: false,
      }
  }
}

