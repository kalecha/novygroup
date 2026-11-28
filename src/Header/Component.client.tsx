'use client'

import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md shadow-sm border-b" {...(theme ? { 'data-theme': theme } : {})}>
      <div className="container py-4 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex justify-start">
          <Link href="/">
            <Logo loading="eager" priority="high" />
          </Link>
        </div>

        <div className="flex justify-end lg:justify-center">
          <HeaderNav data={data} />
        </div>

        <div className="hidden lg:flex justify-end">
          {data.cta?.href && (
            <Link
              href={data.cta.href}
              className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              {data.cta.label ?? 'Contact Us'}
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
