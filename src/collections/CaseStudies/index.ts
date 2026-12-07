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

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'client', 'projectType', 'slug', 'updatedAt'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'client', type: 'text', required: true },

    // The Project Type Switcher
    {
      name: 'projectType',
      type: 'select',
      required: true,
      defaultValue: 'website',
      options: [
        { label: 'Website / Web App', value: 'website' },
        { label: 'Brand Strategy / Graphics', value: 'branding' },
      ],
      admin: {
        description: 'Changes the layout and data fields of the page.',
      },
    },

    // Hero Images
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Main Hero Image',
    },

    // Website Specific Fields
    {
      type: 'collapsible',
      label: 'Website Specific Fields',
      admin: {
        condition: (data) => data.projectType === 'website',
      },
      fields: [
        {
          name: 'mobileHeroImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Mobile Hero Image',
        },
        { name: 'liveLink', type: 'text', label: 'Live Link (URL)' },
        { name: 'timeline', type: 'text', label: 'Timeline' },
      ],
    },

    // Branding Specific Fields
    {
      type: 'collapsible',
      label: 'Branding Specific Fields',
      admin: {
        condition: (data) => data.projectType === 'branding',
      },
      fields: [
        { name: 'industry', type: 'text', label: 'Industry (e.g. Packaging)' },
        { name: 'releaseDate', type: 'text', label: 'Release Date (e.g. November 2023)' },
        {
          name: 'brandingGallery',
          type: 'array',
          label: 'Brand Mockup Gallery',
          minRows: 1,
          admin: {
            description:
              'Upload the mockups (packaging, logos, signage). They will auto-tile into a grid.',
          },
          fields: [
            { name: 'image', type: 'upload', relationTo: 'media', required: true },
            { name: 'caption', type: 'text', label: 'Optional Caption' },
          ],
        },
      ],
    },

    // Shared Fields
    {
      type: 'row',
      fields: [
        { name: 'scope', type: 'text', label: 'Scope (e.g. Brand Identity)' },
        { name: 'deliverables', type: 'text', label: 'Deliverables (e.g. Logo, Packaging)' },
      ],
    },

    { name: 'overview', type: 'textarea', required: true, label: 'Project Overview Text' },

    {
      name: 'challengePoints',
      type: 'array',
      label: 'The Challenge Points',
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
    {
      name: 'solutionPoints',
      type: 'array',
      label: 'The Solution Points',
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },

    {
      type: 'group',
      name: 'highlightBox',
      label: 'Highlight Box (Extra Content)',
      fields: [
        { name: 'eyebrow', type: 'text', label: 'Eyebrow (e.g. The Idea)' },
        { name: 'title', type: 'text', label: 'Highlight Title' },
        { name: 'content', type: 'textarea', label: 'Highlight Content' },
      ],
    },

    {
      name: 'process',
      type: 'array',
      label: 'The Process',
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true, label: 'Phase Title' },
        {
          name: 'steps',
          type: 'array',
          label: 'Steps in this phase',
          fields: [{ name: 'step', type: 'text', required: true, label: 'Step' }],
        },
      ],
    },

    {
      name: 'results',
      type: 'array',
      label: 'Results & Impact List',
      fields: [{ name: 'result', type: 'text', required: true }],
    },

    {
      type: 'tabs',
      tabs: [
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
