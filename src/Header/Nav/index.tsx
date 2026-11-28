'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'

import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { iconMap } from './icons'
import type { IconName } from './iconNames'

type NavItem = NonNullable<HeaderType['navItems']>[number]
type MegaItem = NonNullable<NonNullable<NavItem['megaMenu']>['items']>[number]

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems ?? []
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = null
  }, [])

  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimer.current = setTimeout(() => setOpenIndex(null), 120)
  }, [cancelClose])

  useEffect(() => () => cancelClose(), [cancelClose])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenIndex(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      {/* ============ DESKTOP NAV ============ */}
      <nav className="hidden lg:flex items-center gap-1" onMouseLeave={scheduleClose}>
        {navItems.map((item, i) => {
          const isMega = item.type === 'megaMenu'
          const isOpen = openIndex === i
          const Icon = item.icon ? iconMap[item.icon as IconName] : null
          const label = isMega ? item.label : item.link?.label

          const baseClass =
            'inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors'
          const stateClass = isOpen
            ? 'bg-accent/10 text-accent'
            : 'text-foreground/70 hover:bg-accent/10 hover:text-accent'

          if (isMega) {
            return (
              <div
                key={item.id ?? i}
                className="relative"
                onMouseEnter={() => {
                  cancelClose()
                  setOpenIndex(i)
                }}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className={`${baseClass} ${stateClass}`}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span className="relative top-[1px]">{label ?? 'Menu'}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <MegaPanel item={item} onMouseEnter={cancelClose} onMouseLeave={scheduleClose} />
                )}
              </div>
            )
          }

          return (
            <div
              key={item.id ?? i}
              onMouseEnter={() => {
                cancelClose()
                setOpenIndex(null)
              }}
            >
              {item.link && (
                <CMSLink {...item.link} label={null} className={`${baseClass} ${stateClass}`}>
                  {Icon && <Icon className="h-4 w-4" />}
                  <span className="relative top-[1px]">{label}</span>
                </CMSLink>
              )}
            </div>
          )
        })}
      </nav>

      {/* ============ MOBILE TOGGLE ============ */}
      <button
        type="button"
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent/10 hover:text-accent lg:hidden"
        onClick={() => setMobileOpen((v) => !v)}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* ============ MOBILE DRAWER ============ */}
      {mobileOpen && (
        <MobileDrawer items={navItems} cta={data.cta} onNavigate={() => setMobileOpen(false)} />
      )}
    </>
  )
}

/* ================================================================== */
/*  Mega panel — centered card, cream icon boxes, primary footer CTA  */
/* ================================================================== */

function MegaPanel({
  item,
  onMouseEnter,
  onMouseLeave,
}: {
  item: NavItem
  onMouseEnter: () => void
  onMouseLeave: () => void
}) {
  const columns = typeof item.megaMenu?.columns === 'number' ? item.megaMenu.columns : 2
  const items = item.megaMenu?.items ?? []
  const cols =
    columns <= 1
      ? 'grid-cols-1'
      : columns === 2
        ? 'grid-cols-2'
        : columns === 3
          ? 'grid-cols-3'
          : 'grid-cols-4'

  const isSmall = columns <= 1
  const widthClass =
    columns <= 1
      ? 'w-[300px]'
      : columns === 2
        ? 'w-[600px]'
        : columns === 3
          ? 'w-[800px]'
          : 'w-[1000px]'

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`absolute top-full z-50 hidden pt-3 lg:block ${
        isSmall ? 'left-0' : 'left-1/2 -translate-x-1/2'
      }`}
    >
      <div
        className={`overflow-hidden rounded-md border border-border bg-popover shadow-2xl shadow-black/10 ${widthClass} max-w-[90vw]`}
      >
        <div className={`grid gap-x-6 gap-y-6 p-8 ${cols}`}>
          {items.map((megaItem, ci) => (
            <MegaMenuRow key={megaItem.id ?? ci} item={megaItem as any} />
          ))}
        </div>

        {item.megaMenu?.footerLink?.link && (
          <div className="border-t border-border p-4">
            <CMSLink
              {...item.megaMenu.footerLink.link}
              label={null}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              <span className="inline-flex items-center gap-2">
                {item.megaMenu.footerLink.link.label ?? 'View all'}
                <ChevronRight className="h-4 w-4" />
              </span>
            </CMSLink>
          </div>
        )}
      </div>
    </div>
  )
}

function MegaMenuRow({ item }: { item: MegaItem }) {
  if (!item.link) return null
  const Icon = item.icon ? iconMap[item.icon as IconName] : null
  const isExternal = item.link.url?.startsWith('http')

  return (
    <CMSLink
      {...item.link}
      label={null}
      className="group -m-2 flex items-start gap-4 rounded-md p-2 transition-colors hover:bg-accent/5"
    >
      {Icon && (
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-card text-primary transition-colors group-hover:text-accent">
          <Icon className="h-5 w-5" />
        </span>
      )}
      <span className="min-w-0 pt-0.5">
        <span className="flex items-center gap-1.5 text-sm font-bold text-foreground transition-colors group-hover:text-accent">
          {item.link.label}
          {isExternal && (
            <svg
              className="h-3.5 w-3.5 opacity-60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          )}
        </span>
        {item.description && (
          <span className="mt-1 block text-[13px] leading-relaxed text-muted-foreground">
            {item.description}
          </span>
        )}
      </span>
    </CMSLink>
  )
}

/* ================================================================== */
/*  Mobile drawer                                                      */
/* ================================================================== */

function MobileDrawer({
  items,
  cta,
  onNavigate,
}: {
  items: NavItem[]
  cta?: HeaderType['cta']
  onNavigate: () => void
}) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="absolute left-0 right-0 top-full z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
      <div className="space-y-1 py-4 px-2">
        {items.map((item, i) => {
          const isMega = item.type === 'megaMenu'
          const isOpen = open === i
          const Icon = item.icon ? iconMap[item.icon as IconName] : null

          if (!isMega) {
            return item.link ? (
              <div key={item.id ?? i} className="px-1">
                <CMSLink
                  {...item.link}
                  label={null}
                  appearance="inline"
                  onClick={onNavigate}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-accent/10 hover:text-accent"
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{item.link.label}</span>
                </CMSLink>
              </div>
            ) : null
          }

          return (
            <div key={item.id ?? i} className="px-1">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-accent/10 hover:text-accent"
              >
                <span className="inline-flex items-center gap-2">
                  {Icon && <Icon className="h-4 w-4" />}
                  {item.label ?? 'Menu'}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isOpen && (
                <div className="space-y-1 pb-2 pl-4">
                  {item.megaMenu?.items?.map((mi, ci) =>
                    mi.link ? (
                      <div
                        key={mi.id ?? ci}
                        onClick={onNavigate}
                        className="py-1.5 px-3 text-sm font-medium text-foreground hover:text-accent transition-colors"
                      >
                        <CMSLink {...mi.link} appearance="inline" />
                      </div>
                    ) : null,
                  )}
                  {item.megaMenu?.footerLink?.link && (
                    <div onClick={onNavigate} className="pt-1 px-3">
                      <CMSLink
                        {...item.megaMenu.footerLink.link}
                        appearance="inline"
                        className="text-sm font-semibold text-accent"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}

        {cta && (cta.href || cta.label) && (
          <div className="pt-4 pb-2 px-4">
            <Link
              href={cta.href || '#'}
              onClick={onNavigate}
              className="flex w-full items-center justify-center rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              {cta.label ?? 'Contact Us'}
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
