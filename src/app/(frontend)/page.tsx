import React from 'react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import { HomePageHero } from '@/components/home-page-hero'
import { WhatWeDoBlock } from '@/blocks/WhatWeDo/Component'
import { ClientWorkBlock } from '@/blocks/ClientWork/Component'
import { WeAreNovysideBlock } from '@/blocks/WeAreNovyside/Component'
import { FAQBlock } from '@/blocks/FAQ/Component'
import { HomeCTABlock } from '@/blocks/HomeCTA/Component'
import configPromise from '@payload-config'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import PageClient from './[slug]/page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Home | Novysidegroup',
    description: 'Welcome to Novysidegroup.',
  }
}

export default async function HomePage() {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  // Optionally fetch the 'home' page from CMS if you want to include blocks
  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: 'home',
      },
    },
  })

  const page = result.docs?.[0] || null

  return (
    <article className="pt-16">
      <PageClient />

      {draft && <LivePreviewListener />}

      {/* Hero Section */}
      <HomePageHero />

      {/* CMS Blocks (if configured in /admin), otherwise fall back to core blocks */}
      {page?.layout && page.layout.length > 0 ? (
        <RenderBlocks blocks={page.layout} />
      ) : (
        <>
          <WhatWeDoBlock />
          <ClientWorkBlock />
          <WeAreNovysideBlock />
          <FAQBlock />
          <HomeCTABlock />
        </>
      )}
    </article>
  )
}
