'use client'

import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { getSectionTheme, BackgroundColor } from '@/utilities/sectionTheme'
import { getIcon } from '@/utilities/icons'

export type PrincipleItem = {
  number?: string | null
  icon?: string | null
  title: string
  description: string
}

export type WeAreNovysideBlockProps = {
  backgroundColor?: BackgroundColor | null
  eyebrow?: string | null
  headline?: string | null
  subhead?: string | null
  principles?: PrincipleItem[] | null
  disableInnerContainer?: boolean
}

export const WeAreNovysideBlock: React.FC<WeAreNovysideBlockProps> = ({
  backgroundColor = 'black',
  eyebrow,
  headline,
  subhead,
  principles,
}) => {
  const theme = getSectionTheme(backgroundColor)
  const activePrinciples = principles ?? []
  const reduce = useReducedMotion()

  // CMS-only: If no principles are added, render nothing.
  if (activePrinciples.length === 0) return null

  const headerVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
  }

  const gridVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduce ? 0 : 0.1, delayChildren: reduce ? 0 : 0.1 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  }

  return (
    <section className={`relative w-full py-20 md:py-32 ${theme.sectionBg} ${theme.textColor}`}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        {(eyebrow || headline || subhead) && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={headerVariants}
            className="max-w-3xl mb-16 md:mb-24"
          >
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
          </motion.div>
        )}

        {/* 4 Principles Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={gridVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {activePrinciples.map((item, idx) => {
            const numberLabel = item.number?.trim() || `00${idx + 1}`
            const PrincipleIcon = getIcon(item.icon)

            return (
              <motion.div
                key={item.title || idx}
                variants={cardVariants}
                className={`group relative flex flex-col justify-between rounded-xl ${theme.cardBg} border ${theme.cardBorder} p-7 md:p-8 transition-all duration-300 hover:border-[#E85400] hover:-translate-y-1 hover:shadow-xl hover:shadow-[#E85400]/5 overflow-hidden`}
              >
                {/* Big faded number behind the card */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-4 right-2 select-none font-bold leading-none tracking-tighter text-[8rem] md:text-[10rem] opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-300"
                >
                  {numberLabel}
                </span>

                <div className="relative">
                  <div className="flex items-center justify-between mb-8">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border ${theme.cardBorder} ${
                        theme.isLight ? 'bg-black/[0.04]' : 'bg-white/[0.04]'
                      }`}
                    >
                      {PrincipleIcon ? (
                        <PrincipleIcon className="h-5 w-5 text-[#E85400]" strokeWidth={1.75} />
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-[#E85400]" />
                      )}
                    </div>
                    <span className="h-2 w-2 rounded-full bg-[#2E2E2E] group-hover:bg-[#E85400] transition-colors" />
                  </div>

                  <h3
                    className={`text-xl md:text-2xl font-bold ${theme.textColor} mb-4 tracking-tight group-hover:text-[#E85400] transition-colors`}
                  >
                    {item.title}
                  </h3>

                  <p className={`text-sm md:text-base ${theme.subtextColor} leading-relaxed`}>
                    {item.description}
                  </p>
                </div>

                <div className={`mt-8 pt-4 border-t ${theme.cardBorder}/40 flex justify-end`}>
                  <span
                    className={`text-xs font-mono ${theme.subtextColor} opacity-60 group-hover:text-[#C47015] transition-colors`}
                  >
                    NOVYSIDE // STANDARD
                  </span>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
