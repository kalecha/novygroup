import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'
import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

// Import the Lexical features needed for the Rich Text editor
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'

export const Services: CollectionConfig = {
  slug: 'services',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Service Name' },
    { name: 'heroHeadline', type: 'text', required: true, label: 'Hero Headline' },
    { name: 'heroSubhead', type: 'textarea', required: true, label: 'Hero Subhead' },

    {
      name: 'icon',
      type: 'select',
      label: 'Service Icon',
      options: [
        { label: 'Code', value: 'code' },
        { label: 'Search (SEO)', value: 'search' },
        { label: 'Trending Up (Marketing)', value: 'trendingUp' },
        { label: 'Palette (Design)', value: 'palette' },
        { label: 'Server', value: 'server' },
        { label: 'Wrench (Maintenance)', value: 'wrench' },
      ],
    },

    {
      name: 'processImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Process Section Image',
      admin: {
        description: 'An image of your team working, a laptop with code, or a nice workspace.',
      },
    },

    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'problem',
              type: 'richText',
              label: 'The Problem',
              // This is the magic part that unlocks Headings, Bolding, and Lists
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                    FixedToolbarFeature(), // Keeps the toolbar visible at the top
                  ]
                },
              }),
            },
            {
              name: 'deliverables',
              type: 'array',
              label: 'Deliverables',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'textarea', required: true },
              ],
            },
            {
              name: 'process',
              type: 'array',
              label: 'The Process',
              fields: [
                { name: 'phase', type: 'text', required: true },
                { name: 'description', type: 'text', required: true },
              ],
            },
            {
              name: 'faqs',
              type: 'array',
              label: 'Service FAQs',
              fields: [
                { name: 'question', type: 'text', required: true },
                { name: 'answer', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: 'media' }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    slugField(),
  ],
  versions: {
    drafts: { autosave: { interval: 100 } },
  },
}
