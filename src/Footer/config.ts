import type { GlobalConfig } from 'payload'
import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',

  access: {
    read: () => true,
  },

  fields: [
    // Appearance
    {
      name: 'backgroundColor',
      type: 'select',
      label: 'Footer Background Color',
      defaultValue: 'black',
      options: [
        { label: 'Pitch Black', value: 'black' },
        { label: 'Deep Charcoal', value: 'charcoal' },
        { label: 'Bone White', value: 'white' },
      ],
    },

    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'Footer Logo',
    },

    // Main conversion section
    {
      name: 'ctaEyebrow',
      type: 'text',
      label: 'CTA Eyebrow',
      defaultValue: "LET'S BUILD SOMETHING THAT PERFORMS",
    },

    {
      name: 'ctaHeadline',
      type: 'text',
      label: 'CTA Headline',
      defaultValue: 'Your website should generate business. Not just look good.',
      required: true,
    },

    {
      name: 'ctaBody',
      type: 'textarea',
      label: 'CTA Description',
      defaultValue:
        "Your next customer could already be looking for what you offer. Let's make sure your digital presence gives them a reason to choose you.",
    },

    {
      name: 'ctaButtonText',
      type: 'text',
      label: 'Primary CTA Button Text',
      defaultValue: 'Book Your Strategy Call',
    },

    {
      name: 'ctaButtonUrl',
      type: 'text',
      label: 'Primary CTA Destination',
      defaultValue: '/contact',
      admin: {
        description: 'Use an internal path or a full external booking URL.',
      },
    },

    {
      name: 'ctaDisclaimer',
      type: 'text',
      label: 'CTA Reassurance Text',
      defaultValue: 'No pressure. Just a conversation about your growth.',
    },

    // Trust and positioning
    {
      name: 'trustStatement',
      type: 'text',
      label: 'Trust Statement',
      defaultValue: 'Nairobi-based. Built for the global market.',
    },

    {
      name: 'tagline',
      type: 'text',
      label: 'Footer Tagline',
      defaultValue: 'Engineering digital experiences that move businesses forward.',
    },

    // Contact information
    {
      name: 'ctaEmail',
      type: 'text',
      label: 'Contact Email',
      defaultValue: 'hello@novyside.com',
    },

    {
      name: 'phone',
      type: 'text',
      label: 'Contact Phone Number',
      defaultValue: '+254 (0) 182519213',
    },

    {
      name: 'showPhone',
      type: 'checkbox',
      label: 'Show Phone Number',
      defaultValue: true,
    },

    // Navigation
    {
      name: 'navItems',
      type: 'array',
      label: 'Footer Navigation',
      maxRows: 6,
      fields: [
        link({
          appearances: false,
        }),
      ],
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Footer/RowLabel#RowLabel',
        },
      },
    },

    // Social links
    {
      name: 'showSocials',
      type: 'checkbox',
      label: 'Show Social Links',
      defaultValue: true,
    },

    {
      name: 'socials',
      type: 'array',
      label: 'Social Links',
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: [
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'X (Twitter)', value: 'twitter' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'Facebook', value: 'facebook' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
  ],

  hooks: {
    afterChange: [revalidateFooter],
  },
}
