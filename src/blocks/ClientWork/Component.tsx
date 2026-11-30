'use client'

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react'
import { getSectionTheme, BackgroundColor } from '@/utilities/sectionTheme'
import { renderIcon } from '@/utilities/icons'

import type { Media as MediaDoc } from '@/payload-types'

type ProjectCategory = 'website' | 'branding'

export type ProjectItem = {
  number?: string | null
  category: ProjectCategory
  previewImage?: MediaDoc | string | number | null
  mobilePreviewImage?: MediaDoc | string | number | null
  icon?: string | null
  title: string
  serviceType?: string | null
  location?: string | null
  description?: string | null
  tags?: string | null
  href?: string | null // Keep for backwards compatibility
  caseStudy?: { slug: string } | string | null // New relationship field
}

export type ClientWorkBlockProps = {
  backgroundColor?: BackgroundColor | null
  eyebrow?: string | null
  headline?: string | null
  subhead?: string | null
  websiteTabLabel?: string | null
  brandingTabLabel?: string | null
  scrollHint?: string | null
  projects?: ProjectItem[] | null
  disableInnerContainer?: boolean
}

function resolveImageUrl(img: ProjectItem['previewImage']): string | null {
  if (!img || typeof img !== 'object') return null
  const url = (img as MediaDoc).url
  if (!url) return null
  return url
}

// ENGINEERING LOGIC: Safely resolve the URL.
// Priority 1: The new Case Study relationship.
// Priority 2: The legacy manual href.
function resolveProjectUrl(project: ProjectItem): string | null {
  if (project.caseStudy && typeof project.caseStudy === 'object' && project.caseStudy.slug) {
    return `/case-studies/${project.caseStudy.slug}`
  }
  if (project.href && project.href.trim() !== '' && project.href !== '#') {
    return project.href
  }
  return null
}

export const ClientWorkBlock: React.FC<ClientWorkBlockProps> = ({
  backgroundColor = 'black',
  eyebrow,
  headline,
  subhead,
  websiteTabLabel,
  brandingTabLabel,
  scrollHint,
  projects,
}) => {
  const theme = getSectionTheme(backgroundColor)
  const activeProjects = useMemo(() => projects ?? [], [projects])
  const reduce = useReducedMotion()

  const availableCategories = useMemo(() => {
    const seen = new Set<ProjectCategory>()
    const order: ProjectCategory[] = []
    for (const p of activeProjects) {
      if (p.category && !seen.has(p.category)) {
        seen.add(p.category)
        order.push(p.category)
      }
    }
    return order
  }, [activeProjects])

  const defaultTab = activeProjects[0]?.category ?? availableCategories[0] ?? 'website'
  const [selectedTab, setSelectedTab] = useState<ProjectCategory | null>(null)
  const activeTab =
    selectedTab && availableCategories.includes(selectedTab) ? selectedTab : defaultTab

  // State for the popup device view (desktop/mobile)
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop')

  const filteredProjects = useMemo(
    () => activeProjects.filter((p) => p.category === activeTab),
    [activeProjects, activeTab],
  )

  const railRef = useRef<HTMLDivElement | null>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const updateArrows = useCallback(() => {
    const el = railRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 8)
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }, [])

  useEffect(() => {
    const el = railRef.current
    if (el) el.scrollLeft = 0
    updateArrows()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab])

  useEffect(() => {
    updateArrows()
    const el = railRef.current
    if (!el) return
    el.addEventListener('scroll', updateArrows, { passive: true })
    window.addEventListener('resize', updateArrows)
    return () => {
      el.removeEventListener('scroll', updateArrows)
      window.removeEventListener('resize', updateArrows)
    }
  }, [updateArrows, filteredProjects.length])

  const scrollByCard = (dir: -1 | 1) => {
    const el = railRef.current
    if (!el) return
    const firstCard = el.querySelector<HTMLElement>('[data-file-card]')
    const cardWidth = firstCard?.offsetWidth ?? 420
    const gap = 24
    el.scrollBy({ left: dir * (cardWidth + gap), behavior: 'smooth' })
  }

  if (activeProjects.length === 0) return null

  const headerVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
  }

  const railVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: reduce ? 0 : 0.05 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  }

  const openProject = openIndex !== null ? filteredProjects[openIndex] : null

  // Image resolution for the popup
  const openDesktopImageUrl = openProject ? resolveImageUrl(openProject.previewImage) : null
  const openMobileImageUrl = openProject ? resolveImageUrl(openProject.mobilePreviewImage) : null

  // If deviceView is mobile but no mobile image exists, fallback to desktop
  const activeImageUrl =
    deviceView === 'mobile' && openMobileImageUrl ? openMobileImageUrl : openDesktopImageUrl

  // Safely resolve the active case study URL for the popup button
  const openHasLink = openProject ? resolveProjectUrl(openProject) : null

  const tabLabel = (cat: ProjectCategory) => {
    if (cat === 'website') return websiteTabLabel || 'Website / Web Apps'
    return brandingTabLabel || 'Branding / Graphics'
  }

  // Reset device view to desktop when opening a new project
  const handleOpenProject = (idx: number) => {
    setDeviceView('desktop')
    setOpenIndex(idx)
  }

  return (
    <section className={`relative w-full py-20 md:py-28 ${theme.sectionBg} ${theme.textColor}`}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={headerVariants}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 md:mb-10"
        >
          <div className="max-w-2xl">
            {eyebrow && (
              <p
                className={`text-xs md:text-sm font-semibold uppercase tracking-[0.25em] ${theme.accentColor} mb-4`}
              >
                {eyebrow}
              </p>
            )}
            {headline && (
              <h2
                className={`text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight ${theme.textColor} mb-6 leading-[1.1]`}
              >
                {headline}
              </h2>
            )}
            {subhead && (
              <p className={`text-base md:text-xl ${theme.subtextColor} leading-relaxed`}>
                {subhead}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 self-start md:self-end">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canLeft}
              aria-label="Previous case file"
              className={`flex h-11 w-11 items-center justify-center rounded-lg border ${theme.cardBorder} ${theme.cardBg} ${theme.textColor} transition-all hover:border-[#E85400] hover:text-[#E85400] disabled:opacity-30 disabled:pointer-events-none`}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canRight}
              aria-label="Next case file"
              className={`flex h-11 w-11 items-center justify-center rounded-lg border ${theme.cardBorder} ${theme.cardBg} ${theme.textColor} transition-all hover:border-[#E85400] hover:text-[#E85400] disabled:opacity-30 disabled:pointer-events-none`}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* Tabs */}
        {availableCategories.length > 1 && (
          <div className="flex items-center gap-2 mb-8 md:mb-10">
            {availableCategories.map((cat) => {
              const isActive = cat === activeTab
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedTab(cat)}
                  className={`relative px-4 py-2 text-sm font-semibold rounded-lg border transition-colors ${
                    isActive
                      ? 'border-[#E85400] text-[#E85400]'
                      : `${theme.cardBorder} ${theme.subtextColor} hover:${theme.textColor} hover:border-[#E85400]/40`
                  }`}
                >
                  {tabLabel(cat)}
                </button>
              )
            })}
          </div>
        )}

        {/* Rail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={railVariants}
            ref={railRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredProjects.map((project, idx) => {
              const numberLabel = project.number?.trim() || `0${idx + 1}`
              const imgUrl = resolveImageUrl(project.previewImage)
              const allTags = project.tags
                ? project.tags
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean)
                : []
              const tagList = allTags.slice(0, 2)
              const extraTagCount = allTags.length - tagList.length

              return (
                <motion.button
                  key={project.title || idx}
                  type="button"
                  variants={cardVariants}
                  data-file-card
                  onClick={() => handleOpenProject(idx)}
                  className={`group relative flex-shrink-0 snap-start text-left rounded-2xl ${theme.cardBg} border ${theme.cardBorder} overflow-hidden transition-all duration-300 hover:border-[#E85400]/70 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#E85400]/10 w-[85vw] sm:w-[360px] md:w-[420px]`}
                >
                  <div
                    className={`flex items-center justify-between px-5 py-3 border-b ${theme.cardBorder} text-[11px] font-mono uppercase tracking-widest ${theme.accentColor}`}
                  >
                    <span>
                      FILE {numberLabel} / {String(filteredProjects.length).padStart(2, '0')}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E85400]/70" />
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
                    {imgUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={imgUrl}
                        alt={project.title}
                        loading="lazy"
                        className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                          project.category === 'branding'
                            ? 'object-contain p-4 bg-[#111]'
                            : 'object-cover object-top'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs opacity-40">
                        No preview image
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0px,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_3px)]" />
                    {project.icon && (
                      <div className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-md bg-black/60 backdrop-blur-sm border border-white/10">
                        {renderIcon(project.icon, {
                          className: 'h-4 w-4 text-[#E85400]',
                          strokeWidth: 1.75,
                        })}
                      </div>
                    )}
                  </div>

                  <div className={`mx-5 border-t border-dashed ${theme.cardBorder}`} />

                  <div className="px-5 py-5">
                    {project.serviceType && (
                      <span className="text-[10px] uppercase tracking-widest font-semibold text-[#C47015] mb-2 block">
                        {project.serviceType}
                      </span>
                    )}
                    <h3
                      className={`text-xl md:text-2xl font-bold ${theme.textColor} group-hover:text-[#E85400] transition-colors mb-1`}
                    >
                      {project.title}
                    </h3>
                    {project.location && (
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs ${theme.subtextColor}`}
                      >
                        <Globe2 className="h-3 w-3 text-[#C47015]" />
                        {project.location}
                      </span>
                    )}
                    {project.description && (
                      <p
                        className={`mt-3 text-sm ${theme.subtextColor} leading-relaxed line-clamp-2`}
                      >
                        {project.description}
                      </p>
                    )}
                  </div>

                  {(tagList.length > 0 || extraTagCount > 0) && (
                    <div
                      className={`flex flex-wrap items-center gap-2 px-5 pb-5 pt-3 border-t ${theme.cardBorder}/50`}
                    >
                      {tagList.map((tag) => (
                        <span
                          key={tag}
                          className={`text-[11px] ${theme.subtextColor} ${
                            theme.isLight ? 'bg-black/[0.04]' : 'bg-white/[0.04]'
                          } px-2 py-0.5 rounded border ${theme.cardBorder}`}
                        >
                          {tag}
                        </span>
                      ))}
                      {extraTagCount > 0 && (
                        <span className={`text-[11px] ${theme.subtextColor} opacity-70`}>
                          +{extraTagCount} more
                        </span>
                      )}
                    </div>
                  )}
                </motion.button>
              )
            })}
          </motion.div>
        </AnimatePresence>

        {scrollHint && (
          <p className={`mt-4 text-xs ${theme.subtextColor} opacity-70`}>← {scrollHint} →</p>
        )}
      </div>

      {/* Popup */}
      <AnimatePresence>
        {openProject && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenIndex(null)}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

            <motion.div
              key="dialog"
              role="dialog"
              aria-modal="true"
              aria-label={openProject.title}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={`relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl ${theme.cardBg} border ${theme.cardBorder} shadow-2xl`}
            >
              {/* Sticky Header with Device Switcher */}
              <div
                className={`sticky top-0 z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 md:px-6 py-3 border-b ${theme.cardBorder} ${theme.cardBg} text-[11px] font-mono uppercase tracking-widest ${theme.accentColor}`}
              >
                <span className="flex items-center gap-2">
                  {renderIcon(openProject.icon, { className: 'h-3.5 w-3.5' })}
                  CASE FILE {openProject.number?.trim() || `0${(openIndex ?? 0) + 1}`} /{' '}
                  {String(filteredProjects.length).padStart(2, '0')}
                </span>

                <div className="flex items-center gap-4">
                  {/* Device Switcher */}
                  <div
                    className={`flex items-center p-0.5 rounded-md border ${theme.cardBorder} ${theme.isLight ? 'bg-black/[0.04]' : 'bg-white/[0.04]'}`}
                  >
                    <button
                      type="button"
                      onClick={() => setDeviceView('desktop')}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm transition-colors ${
                        deviceView === 'desktop'
                          ? 'bg-[#E85400]/10 text-[#E85400]'
                          : `${theme.subtextColor} hover:${theme.textColor}`
                      }`}
                      title="Desktop View"
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeviceView('mobile')}
                      disabled={!openMobileImageUrl}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm transition-colors ${
                        !openMobileImageUrl
                          ? 'opacity-30 cursor-not-allowed'
                          : deviceView === 'mobile'
                            ? 'bg-[#E85400]/10 text-[#E85400]'
                            : `${theme.subtextColor} hover:${theme.textColor}`
                      }`}
                      title={openMobileImageUrl ? 'Mobile View' : 'No mobile image uploaded'}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Mobile</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenIndex(null)}
                    aria-label="Close"
                    className={`flex h-8 w-8 items-center justify-center rounded-md border ${theme.cardBorder} ${theme.textColor} hover:border-[#E85400] hover:text-[#E85400] transition-colors`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Image Area */}
              <div
                className={`relative w-full ${deviceView === 'mobile' ? 'bg-[#0A0A0A] py-8 flex justify-center' : 'bg-black/40'}`}
              >
                {activeImageUrl ? (
                  deviceView === 'mobile' ? (
                    // Mobile view styling (phone container)
                    <div className="w-full max-w-[375px] rounded-[2.5rem] border-[8px] border-gray-800 overflow-hidden shadow-2xl bg-white relative">
                      {/* Fake notch */}
                      <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-10">
                        <div className="w-32 h-5 bg-gray-800 rounded-b-xl" />
                      </div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activeImageUrl}
                        alt={openProject.title}
                        className="w-full h-auto block"
                      />
                    </div>
                  ) : (
                    // Desktop view styling
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={activeImageUrl}
                      alt={openProject.title}
                      className="w-full h-auto block"
                    />
                  )
                ) : (
                  <div className="flex h-48 w-full items-center justify-center text-xs opacity-40">
                    No preview image
                  </div>
                )}
              </div>

              {/* Body Content */}
              <div className="p-6 md:p-8">
                {openProject.serviceType && (
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-[#C47015] mb-2 block">
                    {openProject.serviceType}
                  </span>
                )}
                <h3 className={`text-2xl md:text-4xl font-bold ${theme.textColor} mb-3`}>
                  {openProject.title}
                </h3>
                {openProject.location && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-sm ${theme.subtextColor} mb-4`}
                  >
                    <Globe2 className="h-3.5 w-3.5 text-[#C47015]" />
                    {openProject.location}
                  </span>
                )}
                {openProject.description && (
                  <p className={`text-sm md:text-base ${theme.subtextColor} leading-relaxed mb-6`}>
                    {openProject.description}
                  </p>
                )}

                {openProject.tags && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {openProject.tags
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean)
                      .map((tag) => (
                        <span
                          key={tag}
                          className={`text-xs ${theme.subtextColor} ${
                            theme.isLight ? 'bg-black/[0.04]' : 'bg-white/[0.04]'
                          } px-2.5 py-1 rounded border ${theme.cardBorder}`}
                        >
                          {tag}
                        </span>
                      ))}
                  </div>
                )}

                {openHasLink && (
                  <Link
                    href={openHasLink}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E85400] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E85400]/90"
                  >
                    View case study
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
