import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'
import { ICON_NAMES } from './Nav/iconNames'

// Turn ["code", "trendingUp"] into [{ label: "Code" }, { label: "Trending Up" }]
const ICONS = ICON_NAMES.map((value) => ({
  label: value.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase()),
  value,
}))

export const Header: GlobalConfig = {
  slug: 'header',
  access: { read: () => true },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      maxRows: 8,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
      fields: [
        // 1. What kind of nav item?
        {
          name: 'type',
          type: 'radio',
          defaultValue: 'link',
          options: [
            { label: 'Simple Link', value: 'link' },
            { label: 'Mega Menu', value: 'megaMenu' },
          ],
          admin: { layout: 'horizontal' },
        },

        // 2. Icon next to the label in the top bar
        {
          name: 'icon',
          type: 'select',
          options: ICONS,
        },

        // 3. Label — only for mega menus (simple links use link.label)
        {
          name: 'label',
          type: 'text',
          admin: {
            condition: (_data, s) => s?.type === 'megaMenu',
          },
        },

        // 4. Used when type === 'link'
        link({
          appearances: false,
          overrides: {
            admin: {
              condition: (_data, s) => s?.type === 'link',
            },
          },
        }),

        // 5. Used when type === 'megaMenu'
        {
          name: 'megaMenu',
          type: 'group',
          admin: {
            condition: (_data, s) => s?.type === 'megaMenu',
          },
          fields: [
            {
              name: 'columns',
              type: 'number',
              defaultValue: 2,
              min: 1,
              max: 4,
              admin: {
                description: 'Number of columns for the mega menu grid (1-4)',
              },
            },
            {
              name: 'items',
              type: 'array',
              minRows: 1,
              admin: { initCollapsed: true },
              fields: [
                { name: 'icon', type: 'select', options: ICONS },
                { name: 'description', type: 'textarea' },
                link({ appearances: false }),
              ],
            },
            {
              name: 'footerLink',
              type: 'group',
              fields: [link({ appearances: false })],
            },
          ],
        },
      ],
    },

    // 6. Right-side "Contact Us" button (optional but matches your screenshot)
    {
      name: 'cta',
      type: 'group',
      admin: { description: 'Optional button on the right side of the header' },
      fields: [
        { name: 'label', type: 'text', defaultValue: 'Contact Us' },
        { name: 'href', type: 'text' },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
