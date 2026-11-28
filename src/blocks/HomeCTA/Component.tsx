'use client'

import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, Mail, Calendar, ArrowRight, Loader2 } from 'lucide-react'
import { getSectionTheme, BackgroundColor } from '@/utilities/sectionTheme'

export type HomeCTABlockProps = {
  backgroundColor?: BackgroundColor | null
  eyebrow?: string | null
  headline?: string | null
  subhead?: string | null
  email?: string | null
  calendlyUrl?: string | null
}

const SERVICES_OPTIONS = [
  'Website Design & Development',
  'Graphic & 3D Design',
  'Brand Strategy',
  'Digital Marketing',
  'SEO',
  'Web Hosting',
  'Web Maintenance & Care',
]

const BUDGET_OPTIONS = [
  'Under KSh 100K',
  'KSh 100K – 300K',
  'KSh 300K – 700K',
  'KSh 700K – 1.5M',
  'KSh 1.5M+',
]

export const HomeCTABlock: React.FC<HomeCTABlockProps> = ({
  backgroundColor = 'black',
  eyebrow,
  headline,
  subhead,
  email,
  calendlyUrl,
}) => {
  const theme = getSectionTheme(backgroundColor)
  const reduce = useReducedMotion()

  // State for the form inputs
  const [name, setName] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [budget, setBudget] = useState('')
  const [message, setMessage] = useState('')

  // State for the form submission status
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv],
    )
  }

  // ---------------------------------------------------------
  // THE UPDATED HANDLE SUBMIT (Wired to the backend)
  // ---------------------------------------------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormError(null)

    try {
      // 1. Send data to our custom API route
      const response = await fetch('/api/contact-submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email: userEmail,
          services: selectedServices,
          budget,
          message,
        }),
      })

      // 2. If the server responds with an error, throw it to the catch block
      if (!response.ok) {
        throw new Error('Failed to send the message.')
      }

      // 3. Success! Show the success state
      setIsSent(true)
    } catch (error) {
      // 4. Show an error message if the fetch fails
      setFormError('Could not send your request. Please email us directly.')
    } finally {
      // 5. Always turn off the loading spinner
      setIsSubmitting(false)
    }
  }

  const leftVariants = {
    hidden: { opacity: 0, x: reduce ? 0 : -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
  }

  const rightVariants = {
    hidden: { opacity: 0, x: reduce ? 0 : 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
  }

  return (
    <section className={`relative w-full py-20 md:py-32 ${theme.sectionBg} ${theme.textColor}`}>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Copy & Direct Channels */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={leftVariants}
            className="lg:col-span-5"
          >
            {eyebrow && (
              <span
                className={`text-xs font-semibold uppercase tracking-[0.25em] ${theme.accentColor} mb-4 block`}
              >
                {eyebrow}
              </span>
            )}
            {headline && (
              <h2
                className={`text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight ${theme.textColor} mb-6 leading-[1.08]`}
              >
                {headline}
              </h2>
            )}
            {subhead && (
              <p className={`text-base md:text-lg ${theme.subtextColor} leading-relaxed mb-10`}>
                {subhead}
              </p>
            )}

            {/* Direct Channels */}
            <div className="space-y-4 mb-10">
              {email && (
                <a
                  href={`mailto:${email}`}
                  className={`flex items-center gap-4 p-4 rounded-xl ${theme.cardBg} border ${theme.cardBorder} hover:border-[#E85400]/50 transition-colors group`}
                >
                  <div
                    className={`p-2.5 rounded-lg ${theme.isLight ? 'bg-black/[0.04]' : 'bg-white/[0.04]'} text-[#E85400] group-hover:scale-110 transition-transform`}
                  >
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className={`text-xs ${theme.subtextColor}`}>Email our founders</div>
                    <div
                      className={`text-sm font-semibold ${theme.textColor} group-hover:text-[#E85400] transition-colors`}
                    >
                      {email}
                    </div>
                  </div>
                </a>
              )}

              {calendlyUrl && (
                <a
                  href={calendlyUrl}
                  className={`flex items-center gap-4 p-4 rounded-xl ${theme.cardBg} border ${theme.cardBorder} hover:border-[#E85400]/50 transition-colors group`}
                >
                  <div
                    className={`p-2.5 rounded-lg ${theme.isLight ? 'bg-black/[0.04]' : 'bg-white/[0.04]'} text-[#E85400] group-hover:scale-110 transition-transform`}
                  >
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <div className={`text-xs ${theme.subtextColor}`}>Direct discovery call</div>
                    <div
                      className={`text-sm font-semibold ${theme.textColor} group-hover:text-[#E85400] transition-colors`}
                    >
                      Book a Strategy Session →
                    </div>
                  </div>
                </a>
              )}
            </div>

            {/* Trust Bullets */}
            <div className={`space-y-3 pt-8 border-t ${theme.cardBorder}/60`}>
              <div className={`flex items-center gap-3 text-sm ${theme.subtextColor}`}>
                <CheckCircle2 className="h-4 w-4 text-[#E85400] shrink-0" />
                <span>Founder-led execution on every project</span>
              </div>
              <div className={`flex items-center gap-3 text-sm ${theme.subtextColor}`}>
                <CheckCircle2 className="h-4 w-4 text-[#E85400] shrink-0" />
                <span>Boutique client load — no factory queue</span>
              </div>
              <div className={`flex items-center gap-3 text-sm ${theme.subtextColor}`}>
                <CheckCircle2 className="h-4 w-4 text-[#E85400] shrink-0" />
                <span>Built for African businesses scaling globally</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Intake Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={rightVariants}
            className="lg:col-span-7"
          >
            <div
              className={`rounded-2xl ${theme.cardBg} border ${theme.cardBorder} p-8 md:p-10 shadow-2xl`}
            >
              {isSent ? (
                // SUCCESS STATE (Shows after successful API response)
                <div className="text-center py-16">
                  <div className="inline-flex p-4 rounded-full bg-[#E85400]/10 text-[#E85400] mb-6">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className={`text-2xl font-bold ${theme.textColor} mb-3`}>
                    Project brief received.
                  </h3>
                  <p className={`text-sm ${theme.subtextColor} max-w-md mx-auto mb-8`}>
                    We review all inquiries directly. A partner will reach out within 24 hours to
                    schedule discovery.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSent(false)
                      setName('')
                      setUserEmail('')
                      setMessage('')
                      setSelectedServices([])
                    }}
                    className="text-xs font-semibold text-[#E85400] uppercase tracking-wider hover:underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                // FORM STATE (Shows initially and while submitting)
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className={`text-xl font-bold ${theme.textColor} mb-2`}>
                      Tell us about your project
                    </h3>
                    <p className={`text-xs ${theme.subtextColor}`}>
                      Fill out the details below to start the conversation.
                    </p>
                  </div>

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cta-name"
                        className={`block text-xs font-medium ${theme.subtextColor} mb-1.5`}
                      >
                        Full Name *
                      </label>
                      <input
                        id="cta-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className={`w-full rounded-lg bg-transparent border ${theme.cardBorder} px-4 py-3 text-sm ${theme.textColor} placeholder:text-gray-500 focus:outline-none focus:border-[#E85400]`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cta-email"
                        className={`block text-xs font-medium ${theme.subtextColor} mb-1.5`}
                      >
                        Work Email *
                      </label>
                      <input
                        id="cta-email"
                        type="email"
                        required
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        placeholder="john@company.com"
                        className={`w-full rounded-lg bg-transparent border ${theme.cardBorder} px-4 py-3 text-sm ${theme.textColor} placeholder:text-gray-500 focus:outline-none focus:border-[#E85400]`}
                      />
                    </div>
                  </div>

                  {/* Services Needed */}
                  <div>
                    <label className={`block text-xs font-medium ${theme.subtextColor} mb-2`}>
                      Interested in... (Select all that apply)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES_OPTIONS.map((srv) => {
                        const active = selectedServices.includes(srv)
                        return (
                          <button
                            key={srv}
                            type="button"
                            onClick={() => toggleService(srv)}
                            className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                              active
                                ? 'bg-[#E85400] text-white border-[#E85400] font-medium'
                                : `bg-transparent ${theme.subtextColor} ${theme.cardBorder} hover:border-[#E85400]`
                            }`}
                          >
                            {srv}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Budget Tier */}
                  <div>
                    <label className={`block text-xs font-medium ${theme.subtextColor} mb-2`}>
                      Estimated Investment Tier
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {BUDGET_OPTIONS.map((tier) => {
                        const active = budget === tier
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setBudget(tier)}
                            className={`text-xs p-2.5 rounded-lg border text-center transition-all ${
                              active
                                ? 'bg-[#C47015]/20 text-[#C47015] border-[#C47015] font-semibold'
                                : `bg-transparent ${theme.subtextColor} ${theme.cardBorder} hover:border-[#E85400]`
                            }`}
                          >
                            {tier}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="cta-msg"
                      className={`block text-xs font-medium ${theme.subtextColor} mb-1.5`}
                    >
                      Tell us about your project *
                    </label>
                    <textarea
                      id="cta-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, current platform challenges, and expected timeline..."
                      className={`w-full rounded-lg bg-transparent border ${theme.cardBorder} p-4 text-sm ${theme.textColor} placeholder:text-gray-500 focus:outline-none focus:border-[#E85400]`}
                    />
                  </div>

                  {formError && <p className="text-xs text-red-500">{formError}</p>}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#E85400] px-8 py-4 text-base font-bold text-white transition-all hover:bg-[#E85400]/90 disabled:opacity-60 shadow-lg shadow-[#E85400]/20"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Sending details...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <ArrowRight className="h-5 w-5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
