import type { Block } from 'payload'
import { backgroundColorField } from '@/fields/backgroundColor'
import { ICON_OPTIONS } from '@/utilities/icons'

export const WeAreNovyside: Block = {
  slug: 'weAreNovyside',
  interfaceName: 'WeAreNovysideBlock',
  labels: {
    singular: 'We Are Novyside Section',
    plural: 'We Are Novyside Sections',
  },
  fields: [
    backgroundColorField,
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'OUR STANDARD',
      label: 'Eyebrow',
    },
    {
      name: 'headline',
      type: 'text',
      defaultValue: 'Built on four non-negotiable principles.',
      label: 'Headline',
    },
    {
      name: 'subhead',
      type: 'textarea',
      defaultValue:
        'We believe ambitious African enterprises deserve digital platforms engineered to the same high benchmarks as global market leaders.',
      label: 'Subhead',
    },
    {
      name: 'principles',
      type: 'array',
      label: 'Principles',
      minRows: 1,
      maxRows: 4,
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'number',
          type: 'text',
          label: 'Number (e.g. 001) — leave blank to auto-number',
          admin: {
            description: 'Shown large and faded behind the principle title.',
          },
        },
        {
          name: 'icon',
          type: 'select',
          label: 'Principle Icon',
          options: ICON_OPTIONS,
          admin: {
            description: 'Lucide icon shown next to the principle title.',
          },
        },
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Principle Title',
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
          label: 'Principle Description',
        },
      ],
    },
  ],
}
