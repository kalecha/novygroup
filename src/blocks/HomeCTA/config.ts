import type { Block } from 'payload'
import { backgroundColorField } from '@/fields/backgroundColor'

export const HomeCTA: Block = {
  slug: 'homeCTA',
  interfaceName: 'HomeCTABlock',
  labels: {
    singular: 'Home CTA & Contact Section',
    plural: 'Home CTA & Contact Sections',
  },
  fields: [
    backgroundColorField,
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'START A CONVERSATION',
      label: 'Eyebrow',
    },
    {
      name: 'headline',
      type: 'text',
      defaultValue: 'Build With Certainty.',
      label: 'Headline',
    },
    {
      name: 'subhead',
      type: 'textarea',
      defaultValue:
        "If you're scaling a startup, modernizing an enterprise platform, or building a brand that finally matches your ambition — let's talk.",
      label: 'Subhead',
    },
    {
      name: 'email',
      type: 'text',
      defaultValue: 'hello@novyside.com',
      label: 'Contact Email',
    },
    {
      name: 'calendlyUrl',
      type: 'text',
      defaultValue: '/contact',
      label: 'Calendly / Booking URL',
    },
  ],
}
