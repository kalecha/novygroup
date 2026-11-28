import type { Block } from 'payload'
import { backgroundColorField } from '@/fields/backgroundColor'
import { ICON_OPTIONS } from '@/utilities/icons'

export const WhatWeDo: Block = {
  slug: 'whatWeDo',
  interfaceName: 'WhatWeDoBlock',
  labels: {
    singular: 'What We Do Section',
    plural: 'What We Do Sections',
  },
  fields: [
    backgroundColorField,
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'WHAT WE DO',
      label: 'Eyebrow',
    },
    {
      name: 'headline',
      type: 'text',
      defaultValue: 'One team. Seven disciplines. No hand-offs.',
      label: 'Headline',
    },
    {
      name: 'subhead',
      type: 'textarea',
      defaultValue:
        'Design it, grow it, keep it running. Novyside handles your entire digital presence so nothing falls between agencies.',
      label: 'Subhead',
    },
    {
      name: 'pillars',
      type: 'array',
      label: 'Pillars',
      minRows: 1,
      maxRows: 4,
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'number',
          type: 'text',
          label: 'Number (e.g. 01) — leave blank to auto-number',
          admin: {
            description:
              'Optional. Shown large and faded behind the pillar title. Leave empty to use the array index (01, 02, ...).',
          },
        },
        {
          name: 'icon',
          type: 'select',
          label: 'Pillar Icon',
          options: ICON_OPTIONS,
          admin: {
            description: 'Lucide icon shown next to the pillar title.',
          },
        },
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Pillar Title (e.g. Design & Build)',
        },
        {
          name: 'tagline',
          type: 'text',
          label: 'Tagline (e.g. The look and the engine.)',
        },
        {
          name: 'intro',
          type: 'textarea',
          label: 'Intro Description',
        },
        {
          name: 'services',
          type: 'array',
          label: 'Services',
          fields: [
            {
              name: 'icon',
              type: 'select',
              label: 'Service Icon',
              options: ICON_OPTIONS,
            },
            {
              name: 'title',
              type: 'text',
              required: true,
              label: 'Service Name',
            },
            {
              name: 'description',
              type: 'text',
              label: 'One-line Description',
            },
            {
              name: 'href',
              type: 'text',
              label: 'Link URL',
              admin: {
                description:
                  'e.g. /services/website-design-development. Leave blank or set to # to disable the link.',
                placeholder: '#',
              },
            },
          ],
        },
        {
          name: 'cta',
          type: 'group',
          label: 'Pillar CTA',
          fields: [
            {
              name: 'label',
              type: 'text',
              label: 'Button Label',
            },
            {
              name: 'href',
              type: 'text',
              label: 'Button URL',
              admin: {
                placeholder: '#',
              },
            },
          ],
        },
      ],
    },
  ],
}
