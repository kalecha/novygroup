import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import {
  Linkedin,
  Instagram,
  Facebook,
  ArrowUpRight,
  Mail,
  Phone,
  X as XIcon,
  ArrowRight,
} from 'lucide-react'

import type { Media as MediaDoc } from '@/payload-types'

const socialIcons = {
  linkedin: Linkedin,
  twitter: XIcon,
  instagram: Instagram,
  facebook: Facebook,
}

const socialLabels = {
  linkedin: 'LinkedIn',
  twitter: 'X',
  instagram: 'Instagram',
  facebook: 'Facebook',
}

type SocialPlatform = keyof typeof socialIcons

// More forgiving URL parser that adds https:// if missing, or returns '#' for testing
function getSafeExternalUrl(value?: string | null) {
  if (!value) return '#'
  const urlString = value.trim()
  if (urlString === '#') return '#'

  let finalUrl = urlString
  if (!/^https?:\/\//i.test(finalUrl)) {
    finalUrl = `https://${finalUrl}`
  }

  try {
    const url = new URL(finalUrl)
    return url.toString()
  } catch {
    return '#'
  }
}

function getSafeCtaUrl(value?: string | null) {
  const destination = value?.trim()
  if (!destination) return '/contact'
  if (destination.startsWith('/') && !destination.startsWith('//')) {
    return destination
  }
  return getSafeExternalUrl(destination) === '#' ? '/contact' : getSafeExternalUrl(destination)!
}

export async function Footer() {
  const footerData = await getCachedGlobal('footer', 1)()

  const navItems = footerData?.navItems || []
  const socials = footerData?.socials || []

  const bgColor = footerData?.backgroundColor || 'black'
  const customLogo = footerData?.logo as MediaDoc | undefined
  const isWhite = bgColor === 'white'

  // Theme configuration
  const theme = {
    wrapper:
      bgColor === 'white'
        ? 'bg-[#F5F5F5] text-[#111111] border-[#E5E5E5]'
        : bgColor === 'charcoal'
          ? 'bg-[#141414] text-white border-[#2E2E2E]'
          : 'bg-[#0A0A0A] text-white border-[#1C1C1C]',
    muted: isWhite ? 'text-[#666666]' : 'text-[#999999]',
    border: isWhite ? 'border-[#DDDDDD]' : 'border-[#2A2A2A]',
    heading: isWhite ? 'text-[#111111]' : 'text-white',
    secondary: isWhite ? 'text-[#444444]' : 'text-[#BBBBBB]',
  }

  const email = footerData?.ctaEmail || 'hello@novyside.com'
  const phone = footerData?.phone || ''
  const phoneHref = phone.replace(/[^0-9+]/g, '')
  const ctaUrl = getSafeCtaUrl(footerData?.ctaButtonUrl)
  const externalCta = /^https?:\/\//i.test(ctaUrl)

  return (
    <footer className={`${theme.wrapper} border-t overflow-hidden`}>
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        {/* MAIN CONVERSION SECTION */}
        <section className="relative py-20 md:py-28 lg:py-32">
          <div
            aria-hidden="true"
            className="absolute top-16 right-0 w-72 h-72 rounded-full bg-[#E85400]/[0.06] blur-[100px] pointer-events-none"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_0.65fr] gap-12 lg:gap-20 items-center">
            {/* LEFT: Sales message */}
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-7">
                <p className="text-[#E85400] text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase">
                  {footerData?.ctaEyebrow || "LET'S BUILD SOMETHING THAT PERFORMS"}
                </p>
              </div>

              <h2
                className={`text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold tracking-[-0.045em] leading-[1.06] ${theme.heading}`}
              >
                {footerData?.ctaHeadline ||
                  'Your website should generate business. Not just look good.'}
              </h2>

              <p className={`${theme.muted} mt-7 text-base md:text-lg leading-relaxed max-w-xl`}>
                {footerData?.ctaBody ||
                  "Your next customer could already be looking for what you offer. Let's make sure your digital presence gives them a reason to choose you."}
              </p>

              {/* Primary CTA */}
              <div className="mt-9 flex flex-col items-start gap-4">
                {externalCta ? (
                  <a
                    href={ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-4 bg-[#E85400] hover:bg-[#FF6410] text-white px-7 sm:px-9 py-4 rounded-md font-semibold text-base transition-all duration-300 hover:shadow-[0_0_35px_rgba(232,84,0,0.25)] hover:-translate-y-1"
                  >
                    {footerData?.ctaButtonText || 'Book Your Strategy Call'}
                    <ArrowRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                ) : (
                  <Link
                    href={ctaUrl}
                    className="group inline-flex items-center justify-center gap-4 bg-[#E85400] hover:bg-[#FF6410] text-white px-7 sm:px-9 py-4 rounded-md font-semibold text-base transition-all duration-300 hover:shadow-[0_0_35px_rgba(232,84,0,0.25)] hover:-translate-y-1"
                  >
                    {footerData?.ctaButtonText || 'Book Your Strategy Call'}
                    <ArrowRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                )}
                <p className={`text-sm ${theme.muted}`}>
                  {footerData?.ctaDisclaimer ||
                    'No pressure. Just a conversation about your growth.'}
                </p>
              </div>
            </div>

            {/* RIGHT: Brand and direct contact */}
            <div className="lg:justify-self-end w-full max-w-md">
              <Link href="/" aria-label="Novyside home" className="inline-flex mb-8">
                {customLogo?.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={customLogo.url}
                    alt={customLogo.alt || 'Novyside'}
                    width={240}
                    height={80}
                    className="h-10 md:h-12 w-auto max-w-[220px] object-contain"
                  />
                ) : (
                  <Logo
                    loading="lazy"
                    className={`${isWhite ? '' : 'invert'} h-10 md:h-12 w-auto`}
                  />
                )}
              </Link>

              <p className={`${theme.muted} text-sm leading-relaxed max-w-sm`}>
                {footerData?.tagline ||
                  'Engineering digital experiences that move businesses forward.'}
              </p>

              {footerData?.trustStatement && (
                <div className="mt-8 flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#E85400] shrink-0" />
                  <p className={`text-sm font-medium ${theme.secondary}`}>
                    {footerData.trustStatement}
                  </p>
                </div>
              )}

              {/* Direct contact */}
              <div className={`mt-10 pt-7 border-t ${theme.border}`}>
                <p
                  className={`text-xs font-semibold tracking-[0.16em] uppercase ${theme.muted} mb-5`}
                >
                  Prefer to reach us directly?
                </p>

                <div className="flex flex-col gap-5">
                  <a href={`mailto:${email}`} className="group flex items-center gap-4 w-fit">
                    <span className="flex items-center justify-center h-10 w-10 rounded-md border border-[#E85400]/30 text-[#E85400] group-hover:bg-[#E85400] group-hover:text-white transition-colors">
                      <Mail size={17} />
                    </span>
                    <span
                      className={`text-sm md:text-base font-medium ${theme.heading} group-hover:text-[#E85400] transition-colors break-all`}
                    >
                      {email}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className={`${theme.muted} group-hover:text-[#E85400] transition-colors shrink-0`}
                    />
                  </a>

                  {footerData?.showPhone !== false && phone && (
                    <a href={`tel:${phoneHref}`} className="group flex items-center gap-4 w-fit">
                      <span className="flex items-center justify-center h-10 w-10 rounded-md border border-[#E85400]/30 text-[#E85400] group-hover:bg-[#E85400] group-hover:text-white transition-colors">
                        <Phone size={17} />
                      </span>
                      <span
                        className={`text-sm md:text-base font-medium ${theme.heading} group-hover:text-[#E85400] transition-colors`}
                      >
                        {phone}
                      </span>
                      <ArrowUpRight
                        size={16}
                        className={`${theme.muted} group-hover:text-[#E85400] transition-colors shrink-0`}
                      />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER NAVIGATION */}
        <div className={`border-t ${theme.border} py-12`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
            <div>
              <p className={`text-sm font-bold tracking-tight ${theme.heading}`}>
                NOVYSIDE<span className="text-[#E85400]">.</span>
              </p>
              <p className={`mt-3 text-sm leading-relaxed max-w-xs ${theme.muted}`}>
                Building digital experiences and systems that help ambitious businesses grow.
              </p>
            </div>

            <div>
              <p
                className={`text-xs font-semibold tracking-[0.16em] uppercase mb-5 ${theme.muted}`}
              >
                Explore
              </p>
              <nav aria-label="Footer navigation" className="flex flex-col items-start gap-3">
                {navItems.map(({ link }, i) => (
                  <CMSLink
                    key={i}
                    {...link}
                    className={`text-sm ${theme.secondary} hover:text-[#E85400] transition-colors`}
                  />
                ))}
              </nav>
            </div>

            {/* Social links */}
            {footerData?.showSocials !== false && (
              <div>
                <p
                  className={`text-xs font-semibold tracking-[0.16em] uppercase mb-5 ${theme.muted}`}
                >
                  Follow Novyside
                </p>

                <div className="flex items-center gap-3">
                  {socials.map((social, i) => {
                    const platform = social.platform as SocialPlatform
                    const Icon = socialIcons[platform]
                    const safeUrl = getSafeExternalUrl(social.url)

                    if (!Icon) return null

                    return (
                      <a
                        key={`${platform}-${i}`}
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit Novyside on ${socialLabels[platform]}`}
                        className="flex items-center justify-center h-10 w-10 rounded-lg bg-[#E85400] text-white hover:bg-[#E85400]/80 hover:scale-105 transition-all shadow-lg shadow-[#E85400]/20"
                      >
                        <Icon size={17} aria-hidden="true" />
                      </a>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* COPYRIGHT AND LEGAL */}
        <div
          className={`border-t ${theme.border} py-6 flex flex-col sm:flex-row items-center justify-between gap-5`}
        >
          <p className={`text-xs ${theme.muted}`}>
            © {new Date().getFullYear()} Novyside Group. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className={`text-xs ${theme.muted} hover:text-[#E85400] transition-colors`}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className={`text-xs ${theme.muted} hover:text-[#E85400] transition-colors`}
            >
              Terms of Service
            </Link>
          </div>

          <p className={`text-xs ${theme.muted}`}>Nairobi, Kenya.</p>
        </div>
      </div>
    </footer>
  )
}
