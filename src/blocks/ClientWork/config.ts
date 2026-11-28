import type { Block } from 'payload'
import { backgroundColorField } from '@/fields/backgroundColor'
import { ICON_OPTIONS } from '@/utilities/icons'

export const ClientWork: Block = {
  slug: 'clientWork',
  interfaceName: 'ClientWorkBlock',
  labels: {
    singular: 'Client Work Section',
    plural: 'Client Work Sections',
  },
  fields: [
    backgroundColorField,
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'CLIENT WORK',
      label: 'Eyebrow',
    },
    {
      name: 'headline',
      type: 'text',
      defaultValue: 'Design and engineering in practice.',
      label: 'Headline',
    },
    {
      name: 'subhead',
      type: 'textarea',
      defaultValue:
        'Every project below is real work, for real African businesses, currently live and competing on a global standard.',
      label: 'Subhead',
    },
    {
      name: 'websiteTabLabel',
      type: 'text',
      defaultValue: 'Website / Web Apps',
      label: 'Tab label — Website/WebApps group',
    },
    {
      name: 'brandingTabLabel',
      type: 'text',
      defaultValue: 'Branding / Graphics',
      label: 'Tab label — Branding/Graphics group',
    },
    {
      name: 'scrollHint',
      type: 'text',
      defaultValue: 'Drag or use arrows to browse',
      label: 'Rail hint text (below the rail)',
    },
    {
      name: 'projects',
      type: 'array',
      label: 'Projects (case files)',
      minRows: 1,
      maxRows: 12,
      admin: {
        initCollapsed: true,
        description:
          'The category of the FIRST project in this list becomes the default active tab on the website.',
      },
      fields: [
        {
          name: 'number',
          type: 'text',
          label: 'File Number (e.g. 01) — leave blank to auto-number',
        },
        {
          name: 'category',
          type: 'select',
          required: true,
          defaultValue: 'website',
          label: 'Category',
          options: [
            { label: 'Website / Web Apps', value: 'website' },
            { label: 'Branding / Graphics', value: 'branding' },
          ],
        },
        {
          name: 'previewImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Desktop / Laptop Screenshot',
          admin: {
            description: 'Shown inside the file card and as the default view in the popup.',
          },
        },
        {
          name: 'mobilePreviewImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Mobile Screenshot (Optional)',
          admin: {
            description: 'Shown when the user clicks the mobile toggle in the popup.',
          },
        },
        {
          name: 'icon',
          type: 'select',
          label: 'Project Icon (shown in popup header)',
          options: ICON_OPTIONS,
        },
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Client / Project Name',
        },
        {
          name: 'serviceType',
          type: 'text',
          label: 'Service Type Tag (e.g. Web Design & Engineering)',
          admin: {
            description:
              'Small uppercase tag above the title. Different from the Category (which controls which tab the card appears under).',
          },
        },
        {
          name: 'location',
          type: 'text',
          label: 'Location / Market (e.g. Nairobi, Kenya)',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Summary / Impact (shown below the title)',
        },
        {
          name: 'tags',
          type: 'text',
          label: 'Tags (comma separated, max 2 shown + "+N more")',
        },
        {
          name: 'href',
          type: 'text',
          label: 'Case Study URL (e.g. /case-studies/bold-church)',
          admin: {
            placeholder: '#',
            description: 'Set to # or leave blank to disable the "View case study" button.',
          },
        },
      ],
    },
  ],
}
