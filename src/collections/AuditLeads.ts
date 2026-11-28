import type { CollectionConfig } from 'payload'

export const AuditLeads: CollectionConfig = {
  slug: 'audit-leads',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'whatsapp', 'site', 'createdAt'],
  },
  access: {
    create: () => false, // public cannot write. The server route uses the Local API.
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'whatsapp', type: 'text', required: true },
    { name: 'site', type: 'text', required: true },
    { name: 'speedScore', type: 'number' },
    { name: 'searchScore', type: 'number' },
    { name: 'trustScore', type: 'number' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: ['new', 'contacted', 'won', 'lost'],
    },
  ],
}
