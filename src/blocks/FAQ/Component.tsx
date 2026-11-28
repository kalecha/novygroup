'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { getSectionTheme, BackgroundColor } from '@/utilities/sectionTheme'

export type FAQItem = {
  question: string
  answer: string
}

export type FAQBlockProps = {
  backgroundColor?: BackgroundColor | null
  eyebrow?: string | null
  headline?: string | null
  subhead?: string | null
  items?: FAQItem[] | null
  disableInnerContainer?: boolean
}

export const FAQBlock: React.FC<FAQBlockProps> = ({
  backgroundColor = 'black',
  eyebrow,
  headline,
  subhead,
  items,
}) => {
  const theme = getSectionTheme(backgroundColor)
  const activeFaqs = items ?? []
  const reduce = useReducedMotion()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  // CMS-only: If no FAQs are added, render nothing.
  if (activeFaqs.length === 0) return null

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  const headerVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
  }

  const listVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduce ? 0 : 0.05, delayChildren: reduce ? 0 : 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
  }

  return (
    <section className={`relative w-full py-20 md:py-32 ${theme.sectionBg} ${theme.textColor}`}>
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Section Header */}
        {(eyebrow || headline || subhead) && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={headerVariants}
            className="text-center max-w-2xl mx-auto mb-16 md:mb-20"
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
                className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight ${theme.textColor} mb-6`}
              >
                {headline}
              </h2>
            )}
            {subhead && (
              <p className={`text-base md:text-lg ${theme.subtextColor} leading-relaxed`}>
                {subhead}
              </p>
            )}
          </motion.div>
        )}

        {/* Accordion List */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={listVariants}
          className="space-y-4"
        >
          {activeFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx

            return (
              <motion.div
                key={faq.question || idx}
                variants={itemVariants}
                className={`rounded-xl ${theme.cardBg} border ${theme.cardBorder} overflow-hidden transition-colors duration-200 hover:border-[#E85400]/40`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className={`w-full flex items-center justify-between p-6 md:p-7 text-left font-bold text-lg md:text-xl ${theme.textColor} gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85400]`}
                  aria-expanded={isOpen}
                >
                  <span className="flex-1">{faq.question}</span>
                  <span
                    className={`shrink-0 p-1 rounded-full ${
                      theme.isLight ? 'bg-black/[0.04]' : 'bg-white/[0.04]'
                    } text-[#E85400] border ${theme.cardBorder}`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div
                        className={`px-6 pb-6 md:px-7 md:pb-7 text-sm md:text-base ${theme.subtextColor} leading-relaxed border-t ${theme.cardBorder}/50 pt-4`}
                      >
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
