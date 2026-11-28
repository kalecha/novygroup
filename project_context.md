# novysidegroup - 项目上下文

## 项目结构

```
novysidegroup
├── .editorconfig 💾
├── .env.example 💾
├── .gitignore 💾
├── .npmrc 💾
├── .prettierignore 💾
├── .prettierrc.json 🚫
├── components.json 🚫
├── docker-compose.yml 🚫
├── Dockerfile 🚫
├── eslint.config.mjs 🚫
├── next-sitemap.config.cjs 💾
├── next.config.ts ☑️
├── package.json ✅
├── playwright.config.ts ☑️
├── pnpm-lock.yaml 🚫
├── pnpm-workspace.yaml 🚫
├── postcss.config.js ☑️
├── public
│   ├── favicon.ico 💾
│   └── website-template-OG.webp 💾
├── README.md ✅
├── redirects.ts ☑️
├── src
│   ├── access
│   │   ├── anyone.ts ☑️
│   │   ├── authenticated.ts ☑️
│   │   └── authenticatedOrPublished.ts ☑️
│   ├── app
│   │   ├── (frontend)
│   │   │   ├── (sitemaps)
│   │   │   │   ├── pages-sitemap.xml
│   │   │   │   │   └── route.ts ☑️
│   │   │   │   └── posts-sitemap.xml
│   │   │   │       └── route.ts ☑️
│   │   │   ├── [slug]
│   │   │   │   ├── page.client.tsx ☑️
│   │   │   │   └── page.tsx ☑️
│   │   │   ├── api
│   │   │   │   ├── audit
│   │   │   │   │   └── route.ts ☑️
│   │   │   │   └── audit-lead
│   │   │   │       └── route.ts ☑️
│   │   │   ├── globals.css 🚫
│   │   │   ├── layout.tsx ☑️
│   │   │   ├── next
│   │   │   │   ├── exit-preview
│   │   │   │   │   └── route.ts ☑️
│   │   │   │   ├── preview
│   │   │   │   │   └── route.ts ☑️
│   │   │   │   └── seed
│   │   │   │       └── route.ts ☑️
│   │   │   ├── not-found.tsx ☑️
│   │   │   ├── page.tsx ☑️
│   │   │   ├── posts
│   │   │   │   ├── [slug]
│   │   │   │   │   ├── page.client.tsx ☑️
│   │   │   │   │   └── page.tsx ☑️
│   │   │   │   ├── page
│   │   │   │   │   └── [pageNumber]
│   │   │   │   │       ├── page.client.tsx ☑️
│   │   │   │   │       └── page.tsx ☑️
│   │   │   │   ├── page.client.tsx ☑️
│   │   │   │   └── page.tsx ☑️
│   │   │   └── search
│   │   │       ├── page.client.tsx ☑️
│   │   │       └── page.tsx ☑️
│   │   └── (payload)
│   │       ├── admin
│   │       │   ├── [[...segments]]
│   │       │   │   ├── not-found.tsx ☑️
│   │       │   │   └── page.tsx ☑️
│   │       │   └── importMap.js ☑️
│   │       ├── api
│   │       │   ├── [...slug]
│   │       │   │   └── route.ts ☑️
│   │       │   ├── graphql
│   │       │   │   └── route.ts ☑️
│   │       │   └── graphql-playground
│   │       │       └── route.ts ☑️
│   │       ├── custom.scss 🚫
│   │       └── layout.tsx ☑️
│   ├── blocks
│   │   ├── ArchiveBlock
│   │   │   ├── Component.tsx ☑️
│   │   │   └── config.ts ☑️
│   │   ├── Banner
│   │   │   ├── Component.tsx ☑️
│   │   │   └── config.ts ☑️
│   │   ├── CallToAction
│   │   │   ├── Component.tsx ☑️
│   │   │   └── config.ts ☑️
│   │   ├── ClientWork
│   │   │   ├── Component.tsx ☑️
│   │   │   └── config.ts ☑️
│   │   ├── Code
│   │   │   ├── Component.client.tsx ☑️
│   │   │   ├── Component.tsx ☑️
│   │   │   ├── config.ts ☑️
│   │   │   └── CopyButton.tsx ☑️
│   │   ├── Content
│   │   │   ├── Component.tsx ☑️
│   │   │   └── config.ts ☑️
│   │   ├── FAQ
│   │   │   ├── Component.tsx ☑️
│   │   │   └── config.ts ☑️
│   │   ├── Form
│   │   │   ├── Checkbox
│   │   │   │   └── index.tsx ☑️
│   │   │   ├── Component.tsx ☑️
│   │   │   ├── config.ts ☑️
│   │   │   ├── Country
│   │   │   │   ├── index.tsx ☑️
│   │   │   │   └── options.ts ☑️
│   │   │   ├── Email
│   │   │   │   └── index.tsx ☑️
│   │   │   ├── Error
│   │   │   │   └── index.tsx ☑️
│   │   │   ├── fields.tsx ☑️
│   │   │   ├── Message
│   │   │   │   └── index.tsx ☑️
│   │   │   ├── Number
│   │   │   │   └── index.tsx ☑️
│   │   │   ├── Select
│   │   │   │   └── index.tsx ☑️
│   │   │   ├── State
│   │   │   │   ├── index.tsx ☑️
│   │   │   │   └── options.ts ☑️
│   │   │   ├── Text
│   │   │   │   └── index.tsx ☑️
│   │   │   ├── Textarea
│   │   │   │   └── index.tsx ☑️
│   │   │   └── Width
│   │   │       └── index.tsx ☑️
│   │   ├── HomeCTA
│   │   │   ├── Component.tsx ☑️
│   │   │   └── config.ts ☑️
│   │   ├── MediaBlock
│   │   │   ├── Component.tsx ☑️
│   │   │   └── config.ts ☑️
│   │   ├── RelatedPosts
│   │   │   └── Component.tsx ☑️
│   │   ├── RenderBlocks.tsx ☑️
│   │   ├── WeAreNovyside
│   │   │   ├── Component.tsx ☑️
│   │   │   └── config.ts ☑️
│   │   └── WhatWeDo
│   │       ├── Component.tsx ☑️
│   │       └── config.ts ☑️
│   ├── collections
│   │   ├── AuditLeads.ts ☑️
│   │   ├── Categories.ts ☑️
│   │   ├── Media.ts ☑️
│   │   ├── Pages
│   │   │   ├── hooks
│   │   │   │   └── revalidatePage.ts ☑️
│   │   │   └── index.ts ☑️
│   │   ├── Posts
│   │   │   ├── hooks
│   │   │   │   ├── populateAuthors.ts ☑️
│   │   │   │   └── revalidatePost.ts ☑️
│   │   │   └── index.ts ☑️
│   │   └── Users
│   │       └── index.ts ☑️
│   ├── components
│   │   ├── AdminBar
│   │   │   ├── index.scss 🚫
│   │   │   └── index.tsx ☑️
│   │   ├── BeforeDashboard
│   │   │   ├── index.scss 🚫
│   │   │   ├── index.tsx ☑️
│   │   │   └── SeedButton
│   │   │       ├── index.scss 🚫
│   │   │       └── index.tsx ☑️
│   │   ├── BeforeLogin
│   │   │   └── index.tsx ☑️
│   │   ├── Card
│   │   │   └── index.tsx ☑️
│   │   ├── CollectionArchive
│   │   │   └── index.tsx ☑️
│   │   ├── home-page-hero.tsx ☑️
│   │   ├── Link
│   │   │   └── index.tsx ☑️
│   │   ├── LivePreviewListener
│   │   │   └── index.tsx ☑️
│   │   ├── Logo
│   │   │   └── Logo.tsx ☑️
│   │   ├── Media
│   │   │   ├── ImageMedia
│   │   │   │   └── index.tsx ☑️
│   │   │   ├── index.tsx ☑️
│   │   │   ├── types.ts ☑️
│   │   │   └── VideoMedia
│   │   │       └── index.tsx 🚫
│   │   ├── PageRange
│   │   │   └── index.tsx 🚫
│   │   ├── Pagination
│   │   │   └── index.tsx 🚫
│   │   ├── PayloadRedirects
│   │   │   └── index.tsx 🚫
│   │   ├── RichText
│   │   │   └── index.tsx 🚫
│   │   └── ui
│   │       ├── button.tsx 🚫
│   │       ├── card.tsx 🚫
│   │       ├── checkbox.tsx 🚫
│   │       ├── input.tsx 🚫
│   │       ├── label.tsx 🚫
│   │       ├── pagination.tsx 🚫
│   │       ├── select.tsx 🚫
│   │       └── textarea.tsx 🚫
│   ├── cssVariables.js 🚫
│   ├── endpoints
│   │   └── seed
│   │       ├── contact-form.ts 🚫
│   │       ├── contact-page.ts 🚫
│   │       ├── home-static.ts 🚫
│   │       ├── home.ts 🚫
│   │       ├── image-1.ts 🚫
│   │       ├── image-2.ts 🚫
│   │       ├── image-hero-1.ts 🚫
│   │       ├── image-hero1.webp 💾
│   │       ├── image-post1.webp 💾
│   │       ├── image-post2.webp 💾
│   │       ├── image-post3.webp 💾
│   │       ├── index.ts 🚫
│   │       ├── post-1.ts 🚫
│   │       ├── post-2.ts 🚫
│   │       └── post-3.ts 🚫
│   ├── environment.d.ts 🚫
│   ├── fields
│   │   ├── backgroundColor.ts 🚫
│   │   ├── defaultLexical.ts 🚫
│   │   ├── link.ts 🚫
│   │   └── linkGroup.ts 🚫
│   ├── Footer
│   │   ├── Component.tsx 🚫
│   │   ├── config.ts 🚫
│   │   ├── hooks
│   │   │   └── revalidateFooter.ts 🚫
│   │   └── RowLabel.tsx 🚫
│   ├── Header
│   │   ├── Component.client.tsx 🚫
│   │   ├── Component.tsx 🚫
│   │   ├── config.ts 🚫
│   │   ├── hooks
│   │   │   └── revalidateHeader.ts 🚫
│   │   ├── Nav
│   │   │   ├── iconNames.ts 🚫
│   │   │   ├── icons.ts 🚫
│   │   │   └── index.tsx 🚫
│   │   └── RowLabel.tsx 🚫
│   ├── heros
│   │   ├── config.ts 🚫
│   │   ├── HighImpact
│   │   │   └── index.tsx 🚫
│   │   ├── LowImpact
│   │   │   └── index.tsx 🚫
│   │   ├── MediumImpact
│   │   │   └── index.tsx 🚫
│   │   ├── PostHero
│   │   │   └── index.tsx 🚫
│   │   └── RenderHero.tsx 🚫
│   ├── hooks
│   │   ├── populatePublishedAt.ts 🚫
│   │   └── revalidateRedirects.ts 🚫
│   ├── migrations
│   │   ├── 20261003_110344_hero_schema_update.json 🚫
│   │   ├── 20261003_110344_hero_schema_update.ts 🚫
│   │   └── index.ts 🚫
│   ├── payload-types.ts 🚫
│   ├── payload.config.ts 🚫
│   ├── plugins
│   │   └── index.ts 🚫
│   ├── providers
│   │   ├── HeaderTheme
│   │   │   └── index.tsx 🚫
│   │   ├── index.tsx 🚫
│   │   └── Theme
│   │       ├── index.tsx 🚫
│   │       ├── InitTheme
│   │       │   └── index.tsx 🚫
│   │       ├── shared.ts 🚫
│   │       ├── ThemeSelector
│   │       │   ├── index.tsx 🚫
│   │       │   └── types.ts 🚫
│   │       └── types.ts 🚫
│   ├── search
│   │   ├── beforeSync.ts 🚫
│   │   ├── Component.tsx 🚫
│   │   └── fieldOverrides.ts 🚫
│   └── utilities
│       ├── canUseDOM.ts 🚫
│       ├── deepMerge.ts 🚫
│       ├── formatAuthors.ts 🚫
│       ├── formatDateTime.ts 🚫
│       ├── generateMeta.ts 🚫
│       ├── generatePreviewPath.ts 🚫
│       ├── getDocument.ts 🚫
│       ├── getGlobals.ts 🚫
│       ├── getMediaUrl.ts 🚫
│       ├── getMeUser.ts 🚫
│       ├── getRedirects.ts 🚫
│       ├── getURL.ts 🚫
│       ├── mergeOpenGraph.ts 🚫
│       ├── sectionTheme.ts 🚫
│       ├── toKebabCase.ts 🚫
│       ├── ui.ts 🚫
│       ├── useClickableCard.ts 🚫
│       └── useDebounce.ts 🚫
├── tailwind.config.mjs 🚫
├── test.env 💾
├── tests
│   ├── e2e
│   │   ├── admin.e2e.spec.ts 🚫
│   │   └── frontend.e2e.spec.ts 🚫
│   ├── helpers
│   │   ├── login.ts 🚫
│   │   └── seedUser.ts 🚫
│   └── int
│       └── api.int.spec.ts 🚫
├── tsconfig.json 🚫
├── tsconfig.tsbuildinfo 💾
├── vitest.config.mts 💾
└── vitest.setup.ts 🚫
```

### 文件状态说明

- ✅ 高优先级文件（已包含）：README、package.json、配置文件等
- ☑️ 中优先级文件（已包含）：代码文件（.py、.js、.ts等）  
- ✅ 低优先级文件（已包含）：文档、配置等其他文件
- 🔗 软链接文件：指向其他位置的符号链接
- 🔗📁 软链接目录：指向其他目录的符号链接
- ⏭️ 跳过的文件：被忽略规则排除的文件
- 💾 二进制文件：图片、视频、压缩包等
- 📊 文件过大：超过大小限制的文件  
- 🚫 超出限制：超过文件数量限制的文件
- ⚠️ 循环引用：检测到的循环软链接

## 项目文件内容

本文档包含了 100 个主要文件的内容。


### package.json

```json
{
  "name": "novysidegroup",
  "version": "1.0.0",
  "description": "Website template for Payload",
  "license": "MIT",
  "type": "module",
  "scripts": {
    "build": "cross-env NODE_OPTIONS=--no-deprecation next build",
    "postbuild": "next-sitemap --config next-sitemap.config.cjs",
    "dev": "cross-env NODE_OPTIONS=--no-deprecation next dev",
    "dev:prod": "cross-env NODE_OPTIONS=--no-deprecation rm -rf .next && pnpm build && pnpm start",
    "generate:importmap": "cross-env NODE_OPTIONS=--no-deprecation payload generate:importmap",
    "generate:types": "cross-env NODE_OPTIONS=--no-deprecation payload generate:types",
    "ii": "cross-env NODE_OPTIONS=--no-deprecation pnpm --ignore-workspace install",
    "lint": "cross-env NODE_OPTIONS=--no-deprecation eslint .",
    "lint:fix": "cross-env NODE_OPTIONS=--no-deprecation eslint . --fix",
    "payload": "cross-env NODE_OPTIONS=--no-deprecation payload",
    "reinstall": "cross-env NODE_OPTIONS=--no-deprecation rm -rf node_modules && rm pnpm-lock.yaml && pnpm --ignore-workspace install",
    "start": "cross-env NODE_OPTIONS=--no-deprecation next start",
    "test": "pnpm run test:int && pnpm run test:e2e",
    "test:e2e": "cross-env NODE_OPTIONS=\"--no-deprecation --import=tsx/esm\" playwright test --config=playwright.config.ts",
    "test:int": "cross-env NODE_OPTIONS=--no-deprecation vitest run --config ./vitest.config.mts"
  },
  "dependencies": {
    "@payloadcms/admin-bar": "3.90.2",
    "@payloadcms/db-postgres": "3.90.2",
    "@payloadcms/live-preview-react": "3.90.2",
    "@payloadcms/next": "3.90.2",
    "@payloadcms/plugin-form-builder": "3.90.2",
    "@payloadcms/plugin-nested-docs": "3.90.2",
    "@payloadcms/plugin-redirects": "3.90.2",
    "@payloadcms/plugin-search": "3.90.2",
    "@payloadcms/plugin-seo": "3.90.2",
    "@payloadcms/richtext-lexical": "3.90.2",
    "@payloadcms/storage-s3": "^3.90.2",
    "@payloadcms/ui": "3.90.2",
    "@radix-ui/react-checkbox": "^1.0.4",
    "@radix-ui/react-label": "^2.0.2",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-slot": "^1.0.2",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "cross-env": "^7.0.3",
    "dotenv": "16.4.7",
    "framer-motion": "^13.5.0",
    "geist": "^1.3.0",
    "graphql": "^16.8.2",
    "lucide-react": "0.563.0",
    "next": "16.3.3",
    "next-sitemap": "^4.2.3",
    "payload": "3.90.2",
    "prism-react-renderer": "^2.3.1",
    "react": "19.2.6",
    "react-dom": "19.2.6",
    "react-hook-form": "7.71.1",
    "resend": "^6.32.1",
    "sharp": "0.35.4",
    "tailwind-merge": "^3.4.0",
    "zod": "^4.6.5"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3.2.0",
    "@playwright/test": "1.58.2",
    "@tailwindcss/postcss": "^4.1.18",
    "@tailwindcss/typography": "^0.5.19",
    "@testing-library/react": "16.3.0",
    "@types/escape-html": "^1.0.2",
    "@types/node": "22.19.9",
    "@types/react": "19.2.14",
    "@types/react-dom": "19.2.3",
    "@vitejs/plugin-react": "4.5.2",
    "autoprefixer": "^10.4.19",
    "eslint": "^9.16.0",
    "eslint-config-next": "16.3.3",
    "jsdom": "28.0.0",
    "postcss": "^8.5.28",
    "prettier": "^3.4.2",
    "tailwindcss": "^4.1.18",
    "tsx": "4.23.15",
    "tw-animate-css": "^1.4.0",
    "typescript": "5.7.3",
    "vite-tsconfig-paths": "6.0.5",
    "vitest": "4.0.18"
  },
  "engines": {
    "node": "^18.20.2 || >=20.9.0",
    "pnpm": "^9 || ^10 || ^11"
  },
  "pnpm": {
    "onlyBuiltDependencies": [
      "sharp",
      "esbuild",
      "unrs-resolver"
    ]
  }
}

```


### README.md

```markdown
# Payload Website Template

This is the official [Payload Website Template](https://github.com/payloadcms/payload/blob/3.x/templates/website). Use it to power websites, blogs, or portfolios from small to enterprise. This repo includes a fully-working backend, enterprise-grade admin panel, and a beautifully designed, production-ready website.

This template is right for you if you are working on:

- A personal or enterprise-grade website, blog, or portfolio
- A content publishing platform with a fully featured publication workflow
- Exploring the capabilities of Payload

Core features:

- [Pre-configured Payload Config](#how-it-works)
- [Authentication](#users-authentication)
- [Access Control](#access-control)
- [Layout Builder](#layout-builder)
- [Draft Preview](#draft-preview)
- [Live Preview](#live-preview)
- [On-demand Revalidation](#on-demand-revalidation)
- [SEO](#seo)
- [Search](#search)
- [Redirects](#redirects)
- [Jobs and Scheduled Publishing](#jobs-and-scheduled-publish)
- [Website](#website)

## Quick Start

To spin up this example locally, follow these steps:

### Clone

If you have not done so already, you need to have standalone copy of this repo on your machine. If you've already cloned this repo, skip to [Development](#development).

Use the `create-payload-app` CLI to clone this template directly to your machine:

```bash
pnpx create-payload-app my-project -t website
```

### Development

1. First [clone the repo](#clone) if you have not done so already
1. `cd my-project && cp .env.example .env` to copy the example environment variables
1. `pnpm install && pnpm dev` to install dependencies and start the dev server
1. open `http://localhost:3000` to open the app in your browser

That's it! Changes made in `./src` will be reflected in your app. Follow the on-screen instructions to login and create your first admin user. Then check out [Production](#production) once you're ready to build and serve your app, and [Deployment](#deployment) when you're ready to go live.

## How it works

The Payload config is tailored specifically to the needs of most websites. It is pre-configured in the following ways:

### Collections

See the [Collections](https://payloadcms.com/docs/configuration/collections) docs for details on how to extend this functionality.

- #### Users (Authentication)

  Users are auth-enabled collections that have access to the admin panel and unpublished content. See [Access Control](#access-control) for more details.

  For additional help, see the official [Auth Example](https://github.com/payloadcms/payload/tree/3.x/examples/auth) or the [Authentication](https://payloadcms.com/docs/authentication/overview#authentication-overview) docs.

- #### Posts

  Posts are used to generate blog posts, news articles, or any other type of content that is published over time. All posts are layout builder enabled so you can generate unique layouts for each post using layout-building blocks, see [Layout Builder](#layout-builder) for more details. Posts are also draft-enabled so you can preview them before publishing them to your website, see [Draft Preview](#draft-preview) for more details.

- #### Pages

  All pages are layout builder enabled so you can generate unique layouts for each page using layout-building blocks, see [Layout Builder](#layout-builder) for more details. Pages are also draft-enabled so you can preview them before publishing them to your website, see [Draft Preview](#draft-preview) for more details.

- #### Media

  This is the uploads enabled collection used by pages, posts, and projects to contain media like images, videos, downloads, and other assets. It features pre-configured sizes, focal point and manual resizing to help you manage your pictures.

- #### Categories

  A taxonomy used to group posts together. Categories can be nested inside of one another, for example "News > Technology". See the official [Payload Nested Docs Plugin](https://payloadcms.com/docs/plugins/nested-docs) for more details.

### Globals

See the [Globals](https://payloadcms.com/docs/configuration/globals) docs for details on how to extend this functionality.

- `Header`

  The data required by the header on your front-end like nav links.

- `Footer`

  Same as above but for the footer of your site.

## Access control

Basic access control is setup to limit access to various content based based on publishing status.

- `users`: Users can access the admin panel and create or edit content.
- `posts`: Everyone can access published posts, but only users can create, update, or delete them.
- `pages`: Everyone can access published pages, but only users can create, update, or delete them.

For more details on how to extend this functionality, see the [Payload Access Control](https://payloadcms.com/docs/access-control/overview#access-control) docs.

## Layout Builder

Create unique page layouts for any type of content using a powerful layout builder. This template comes pre-configured with the following layout building blocks:

- Hero
- Content
- Media
- Call To Action
- Archive

Each block is fully designed and built into the front-end website that comes with this template. See [Website](#website) for more details.

## Lexical editor

A deep editorial experience that allows complete freedom to focus just on writing content without breaking out of the flow with support for Payload blocks, media, links and other features provided out of the box. See [Lexical](https://payloadcms.com/docs/rich-text/overview) docs.

## Draft Preview

All posts and pages are draft-enabled so you can preview them before publishing them to your website. To do this, these collections use [Versions](https://payloadcms.com/docs/configuration/collections#versions) with `drafts` set to `true`. This means that when you create a new post, project, or page, it will be saved as a draft and will not be visible on your website until you publish it. This also means that you can preview your draft before publishing it to your website. To do this, we automatically format a custom URL which redirects to your front-end to securely fetch the draft version of your content.

Since the front-end of this template is statically generated, this also means that pages, posts, and projects will need to be regenerated as changes are made to published documents. To do this, we use an `afterChange` hook to regenerate the front-end when a document has changed and its `_status` is `published`.

For more details on how to extend this functionality, see the official [Draft Preview Example](https://github.com/payloadcms/payload/tree/3.x/examples/draft-preview).

## Live preview

In addition to draft previews you can also enable live preview to view your end resulting page as you're editing content with full support for SSR rendering. See [Live preview docs](https://payloadcms.com/docs/live-preview/overview) for more details.

## On-demand Revalidation

We've added hooks to collections and globals so that all of your pages, posts, footer, or header changes will automatically be updated in the frontend via on-demand revalidation supported by Nextjs.

> Note: if an image has been changed, for example it's been cropped, you will need to republish the page it's used on in order to be able to revalidate the Nextjs image cache.

## SEO

This template comes pre-configured with the official [Payload SEO Plugin](https://payloadcms.com/docs/plugins/seo) for complete SEO control from the admin panel. All SEO data is fully integrated into the front-end website that comes with this template. See [Website](#website) for more details.

## Search

This template also pre-configured with the official [Payload Search Plugin](https://payloadcms.com/docs/plugins/search) to showcase how SSR search features can easily be implemented into Next.js with Payload. See [Website](#website) for more details.

## Redirects

If you are migrating an existing site or moving content to a new URL, you can use the `redirects` collection to create a proper redirect from old URLs to new ones. This will ensure that proper request status codes are returned to search engines and that your users are not left with a broken link. This template comes pre-configured with the official [Payload Redirects Plugin](https://payloadcms.com/docs/plugins/redirects) for complete redirect control from the admin panel. All redirects are fully integrated into the front-end website that comes with this template. See [Website](#website) for more details.

## Jobs and Scheduled Publish

We have configured [Scheduled Publish](https://payloadcms.com/docs/versions/drafts#scheduled-publish) which uses the [jobs queue](https://payloadcms.com/docs/jobs-queue/jobs) in order to publish or unpublish your content on a scheduled time. The tasks are run on a cron schedule and can also be run as a separate instance if needed.

> Note: When deployed on Vercel, depending on the plan tier, you may be limited to daily cron only.

## Website

This template includes a beautifully designed, production-ready front-end built with the [Next.js App Router](https://nextjs.org), served right alongside your Payload app in a instance. This makes it so that you can deploy both your backend and website where you need it.

Core features:

- [Next.js App Router](https://nextjs.org)
- [TypeScript](https://www.typescriptlang.org)
- [React Hook Form](https://react-hook-form.com)
- [Payload Admin Bar](https://github.com/payloadcms/payload/tree/3.x/packages/admin-bar)
- [TailwindCSS styling](https://tailwindcss.com/)
- [shadcn/ui components](https://ui.shadcn.com/)
- User Accounts and Authentication
- Fully featured blog
- Publication workflow
- Dark mode
- Pre-made layout building blocks
- SEO
- Search
- Redirects
- Live preview

### Cache

Although Next.js includes a robust set of caching strategies out of the box, Payload Cloud proxies and caches all files through Cloudflare using the [Official Cloud Plugin](https://www.npmjs.com/package/@payloadcms/payload-cloud). This means that Next.js caching is not needed and is disabled by default. If you are hosting your app outside of Payload Cloud, you can easily reenable the Next.js caching mechanisms by removing the `no-store` directive from all fetch requests in `./src/app/_api` and then removing all instances of `export const dynamic = 'force-dynamic'` from pages files, such as `./src/app/(pages)/[slug]/page.tsx`. For more details, see the official [Next.js Caching Docs](https://nextjs.org/docs/app/building-your-application/caching).

## Development

To spin up this example locally, follow the [Quick Start](#quick-start). Then [Seed](#seed) the database with a few pages, posts, and projects.

### Working with Postgres

Postgres and other SQL-based databases follow a strict schema for managing your data. In comparison to our MongoDB adapter, this means that there's a few extra steps to working with Postgres.

Note that often times when making big schema changes you can run the risk of losing data if you're not manually migrating it.

#### Local development

Ideally we recommend running a local copy of your database so that schema updates are as fast as possible. By default the Postgres adapter has `push: true` for development environments. This will let you add, modify and remove fields and collections without needing to run any data migrations.

If your database is pointed to production you will want to set `push: false` otherwise you will risk losing data or having your migrations out of sync.

#### Migrations

[Migrations](https://payloadcms.com/docs/database/migrations) are essentially SQL code versions that keeps track of your schema. When deploy with Postgres you will need to make sure you create and then run your migrations.

Locally create a migration

```bash
pnpm payload migrate:create
```

This creates the migration files you will need to push alongside with your new configuration.

On the server after building and before running `pnpm start` you will want to run your migrations

```bash
pnpm payload migrate
```

This command will check for any migrations that have not yet been run and try to run them and it will keep a record of migrations that have been run in the database.

### Docker

Alternatively, you can use [Docker](https://www.docker.com) to spin up this template locally. To do so, follow these steps:

1. Follow [steps 1 and 2 from above](#development), the docker-compose file will automatically use the `.env` file in your project root
1. Next run `docker-compose up`
1. Follow [steps 4 and 5 from above](#development) to login and create your first admin user

That's it! The Docker instance will help you get up and running quickly while also standardizing the development environment across your teams.

### Seed

To seed the database with a few pages, posts, and projects you can click the 'seed database' link from the admin panel.

The seed script will also create a demo user for demonstration purposes only:

- Demo Author
  - Email: `demo-author@payloadcms.com`
  - Password: `password`

> NOTICE: seeding the database is destructive because it drops your current database to populate a fresh one from the seed template. Only run this command if you are starting a new project or can afford to lose your current data.

## Production

To run Payload in production, you need to build and start the Admin panel. To do so, follow these steps:

1. Invoke the `next build` script by running `pnpm build` or `npm run build` in your project root. This creates a `.next` directory with a production-ready admin bundle.
1. Finally run `pnpm start` or `npm run start` to run Node in production and serve Payload from the `.build` directory.
1. When you're ready to go live, see Deployment below for more details.

### Deploying to Vercel

This template can also be deployed to Vercel for free. You can get started by choosing the Vercel DB adapter during the setup of the template or by manually installing and configuring it:

```bash
pnpm add @payloadcms/db-vercel-postgres
```

```ts
// payload.config.ts
import { vercelPostgresAdapter } from '@payloadcms/db-vercel-postgres'

export default buildConfig({
  // ...
  db: vercelPostgresAdapter({
    pool: {
      connectionString: process.env.POSTGRES_URL || '',
    },
  }),
  // ...
```

We also support Vercel's blob storage:

```bash
pnpm add @payloadcms/storage-vercel-blob
```

```ts
// payload.config.ts
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'

export default buildConfig({
  // ...
  plugins: [
    vercelBlobStorage({
      collections: {
        [Media.slug]: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
  // ...
```

There is also a simplified [one click deploy](https://github.com/payloadcms/payload/tree/3.x/templates/with-vercel-postgres) to Vercel should you need it.

### Self-hosting

Before deploying your app, you need to:

1. Ensure your app builds and serves in production. See [Production](#production) for more details.
2. You can then deploy Payload as you would any other Node.js or Next.js application either directly on a VPS, DigitalOcean's Apps Platform, via Coolify or more. More guides coming soon.

You can also deploy your app manually, check out the [deployment documentation](https://payloadcms.com/docs/production/deployment) for full details.

## Questions

If you have any issues or questions, reach out to us on [Discord](https://discord.com/invite/payload) or start a [GitHub discussion](https://github.com/payloadcms/payload/discussions).

```


### next.config.ts

```typescript
import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)
import { redirects } from './redirects'

const NEXT_PUBLIC_SERVER_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.__NEXT_PRIVATE_ORIGIN || 'http://localhost:3000'

const nextConfig: NextConfig = {
  // Temporarily required on Windows until Next.js fixes Turbopack Sass resolution.
  // See: https://github.com/vercel/next.js/issues/86431
  sassOptions: {
    loadPaths: ['./node_modules/@payloadcms/ui/dist/scss/'],
  },
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
    qualities: [100],
    remotePatterns: [
      ...[NEXT_PUBLIC_SERVER_URL /* 'https://example.com' */].map((item) => {
        const url = new URL(item)

        return {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', '') as 'http' | 'https',
        }
      }),
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  reactStrictMode: true,
  redirects,
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })

```


### playwright.config.ts

```typescript
import { defineConfig, devices } from '@playwright/test'

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import 'dotenv/config'

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests/e2e',
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: 'chromium' },
    },
  ],
  webServer: {
    command: 'pnpm dev',
    reuseExistingServer: true,
    url: 'http://localhost:3000',
  },
})

```


### postcss.config.js

```javascript
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}

export default config

```


### redirects.ts

```typescript
import type { NextConfig } from 'next'

export const redirects: NextConfig['redirects'] = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  return [internetExplorerRedirect]
}

```


### src\access\anyone.ts

```typescript
import type { Access } from 'payload'

export const anyone: Access = () => true

```


### src\access\authenticated.ts

```typescript
import type { AccessArgs } from 'payload'

import type { User } from '@/payload-types'

type isAuthenticated = (args: AccessArgs<User>) => boolean

export const authenticated: isAuthenticated = ({ req: { user } }) => {
  return Boolean(user)
}

```


### src\access\authenticatedOrPublished.ts

```typescript
import type { Access } from 'payload'

export const authenticatedOrPublished: Access = ({ req: { user } }) => {
  if (user) {
    return true
  }

  return {
    _status: {
      equals: 'published',
    },
  }
}

```


### src\app\(frontend)\(sitemaps)\pages-sitemap.xml\route.ts

```typescript
import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'

const getPagesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL =
      process.env.NEXT_PUBLIC_SERVER_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      'https://example.com'

    const results = await payload.find({
      collection: 'pages',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    const dateFallback = new Date().toISOString()

    const defaultSitemap = [
      {
        loc: `${SITE_URL}/search`,
        lastmod: dateFallback,
      },
      {
        loc: `${SITE_URL}/posts`,
        lastmod: dateFallback,
      },
    ]

    const sitemap = results.docs
      ? results.docs
          .filter((page) => Boolean(page?.slug))
          .map((page) => {
            return {
              loc: page?.slug === 'home' ? `${SITE_URL}/` : `${SITE_URL}/${page?.slug}`,
              lastmod: page.updatedAt || dateFallback,
            }
          })
      : []

    return [...defaultSitemap, ...sitemap]
  },
  ['pages-sitemap'],
  {
    tags: ['pages-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getPagesSitemap()

  return getServerSideSitemap(sitemap)
}

```


### src\app\(frontend)\(sitemaps)\posts-sitemap.xml\route.ts

```typescript
import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'

const getPostsSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL =
      process.env.NEXT_PUBLIC_SERVER_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      'https://example.com'

    const results = await payload.find({
      collection: 'posts',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    const dateFallback = new Date().toISOString()

    const sitemap = results.docs
      ? results.docs
          .filter((post) => Boolean(post?.slug))
          .map((post) => ({
            loc: `${SITE_URL}/posts/${post?.slug}`,
            lastmod: post.updatedAt || dateFallback,
          }))
      : []

    return sitemap
  },
  ['posts-sitemap'],
  {
    tags: ['posts-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getPostsSitemap()

  return getServerSideSitemap(sitemap)
}

```


### src\app\(frontend)\api\audit\route.ts

```typescript
// PURPOSE: runs the audit and returns the speed, search and trust scores

import { NextResponse } from 'next/server'
import { z } from 'zod'

export const runtime = 'nodejs'
export const maxDuration = 60

const Body = z.object({ url: z.string().trim().min(3).max(300) })

const PRIVATE_V4 = /^(0\.|10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/
const IPV4_LITERAL = /^\d{1,3}(\.\d{1,3}){3}$/

function isPublicHost(host: string) {
  const h = host.toLowerCase()
  if (
    h === 'localhost' ||
    h.endsWith('.localhost') ||
    h.endsWith('.local') ||
    h.endsWith('.internal')
  )
    return false
  if (h.includes(':') || h.startsWith('[')) return false
  if (IPV4_LITERAL.test(h) || PRIVATE_V4.test(h)) return false
  return h.includes('.')
}

function normalizeUrl(input: string): URL | null {
  try {
    const withProto = /^https?:\/\//i.test(input) ? input : `https://${input}`
    const u = new URL(withProto)
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null
    if (u.username || u.password) return null
    if (!isPublicHost(u.hostname)) return null
    return u
  } catch {
    return null
  }
}

// In-memory limiter. On Vercel each instance has its own memory, so this only slows casual abuse.
// Swap for Upstash Redis (@upstash/ratelimit) before you run paid traffic to this page.
const hits = new Map<string, number[]>()
const WINDOW_MS = 60 * 60 * 1000
const MAX_HITS = 3

function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k)
  }
  return false
}

type Audit = {
  score: number | null
  title: string
  details?: { type?: string; overallSavingsMs?: number }
}
type Cat = { score: number | null; auditRefs?: { id: string; weight: number }[] }

const pct = (c?: Cat) => Math.round((c?.score ?? 0) * 100)

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (limited(ip)) {
    return NextResponse.json(
      { error: 'You have run the maximum audits for this hour. Try again later.' },
      { status: 429 },
    )
  }

  const parsed = Body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Enter a valid website address.' }, { status: 400 })
  }
  const target = normalizeUrl(parsed.data.url)
  if (!target) {
    return NextResponse.json({ error: 'Enter a valid public website address.' }, { status: 400 })
  }

  const key = process.env.PSI_API_KEY
  if (!key) {
    return NextResponse.json({ error: 'The audit service is not configured.' }, { status: 500 })
  }

  const qs = new URLSearchParams({ url: target.toString(), strategy: 'mobile', key })
  for (const c of ['performance', 'seo', 'best-practices']) qs.append('category', c)

  try {
    const res = await fetch(
      `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${qs.toString()}`,
      { signal: AbortSignal.timeout(55_000), cache: 'no-store' },
    )
    if (!res.ok) {
      return NextResponse.json(
        { error: 'We could not audit that site. Check the address and try again.' },
        { status: 502 },
      )
    }
    const json = await res.json()
    const lh = json.lighthouseResult
    const cats = (lh?.categories ?? {}) as Record<string, Cat>
    const audits = (lh?.audits ?? {}) as Record<string, Audit>

    const speedFixes = Object.values(audits)
      .filter((a) => a.details?.type === 'opportunity' && (a.details.overallSavingsMs ?? 0) > 0)
      .sort((a, b) => (b.details?.overallSavingsMs ?? 0) - (a.details?.overallSavingsMs ?? 0))
      .map((a) => a.title)

    const seoFixes = (cats.seo?.auditRefs ?? [])
      .filter((r) => r.weight > 0 && audits[r.id]?.score === 0)
      .map((r) => audits[r.id].title)

    const fixes = [...speedFixes, ...seoFixes].slice(0, 3)

    return NextResponse.json({
      url: target.toString(),
      scores: {
        speed: pct(cats.performance),
        search: pct(cats.seo),
        trust: pct(cats['best-practices']),
      },
      fixes,
    })
  } catch {
    return NextResponse.json(
      { error: 'The audit took too long. Try again in a moment.' },
      { status: 504 },
    )
  }
}

```


### src\app\(frontend)\api\audit-lead\route.ts

```typescript
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'
import { getPayload } from 'payload'
import config from '@payload-config'

export const runtime = 'nodejs'

const Body = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  whatsapp: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,19}$/, 'Enter a valid WhatsApp number.'),
  company: z.string().max(0).optional(), // honeypot: must stay empty
  url: z.string().trim().url().max(300),
  scores: z.object({
    speed: z.number().min(0).max(100),
    search: z.number().min(0).max(100),
    trust: z.number().min(0).max(100),
  }),
})

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// In-memory limiter. Replace with Upstash Redis before paid traffic.
const hits = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000)
  if (recent.length >= 5) return true
  recent.push(now)
  hits.set(ip, recent)
  return false
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (limited(ip)) {
    return NextResponse.json({ error: 'Too many requests. Try again later.' }, { status: 429 })
  }

  const raw = await req.json().catch(() => null)

  // Bots fill the honeypot. Return success so they learn nothing.
  if (raw && typeof raw.company === 'string' && raw.company.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const parsed = Body.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Check your details and try again.' },
      { status: 400 },
    )
  }
  const { name, email, whatsapp, url, scores } = parsed.data

  // 1. Save the lead in Payload. This is the step that must succeed.
  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'audit-leads',
      data: {
        name,
        email,
        whatsapp,
        site: url,
        speedScore: scores.speed,
        searchScore: scores.search,
        trustScore: scores.trust,
      },
    })
  } catch {
    return NextResponse.json({ error: 'Could not save. Try again.' }, { status: 502 })
  }

  // 2. Email notification. A bonus. It never fails the request.
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.LEAD_TO_EMAIL
  const from = process.env.LEAD_FROM_EMAIL
  if (apiKey && to && from) {
    try {
      const resend = new Resend(apiKey)
      await resend.emails.send({
        from,
        to,
        replyTo: email,
        subject: `New audit lead: ${name} (${scores.speed}/${scores.search}/${scores.trust})`,
        html: `
          <h2>New Digital Authority Audit lead</h2>
          <p><strong>Name:</strong> ${esc(name)}</p>
          <p><strong>Email:</strong> ${esc(email)}</p>
          <p><strong>WhatsApp:</strong> ${esc(whatsapp)}</p>
          <p><strong>Site:</strong> ${esc(url)}</p>
          <p><strong>Speed:</strong> ${scores.speed} | <strong>Search:</strong> ${scores.search} | <strong>Trust:</strong> ${scores.trust}</p>
        `,
      })
    } catch {
      // Lead is already saved. Ignore email failure.
    }
  }

  return NextResponse.json({ ok: true })
}

```


### src\app\(frontend)\layout.tsx

```tsx
import type { Metadata } from 'next'

import { Overpass } from 'next/font/google'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

const fontOverpass = Overpass({
  subsets: ['latin'],
  variable: '--font-overpass',
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html className={fontOverpass.variable} lang="en" suppressHydrationWarning>
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    creator: '@payloadcms',
  },
}

```


### src\app\(frontend)\next\exit-preview\route.ts

```typescript
import { draftMode } from 'next/headers'

export async function GET(): Promise<Response> {
  const draft = await draftMode()
  draft.disable()
  return new Response('Draft mode is disabled')
}

```


### src\app\(frontend)\next\preview\route.ts

```typescript
import type { PayloadRequest } from 'payload'
import { getPayload } from 'payload'
import { getSafeRedirect } from 'payload/shared'

import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { NextRequest } from 'next/server'

import configPromise from '@payload-config'

export type PreviewSearchParams = {
  path: string
  previewSecret: string
}

export async function GET(req: NextRequest): Promise<Response> {
  const payload = await getPayload({ config: configPromise })

  const { searchParams } = new URL(req.url)

  const path = searchParams.get('path')
  const previewSecret = searchParams.get('previewSecret')

  if (previewSecret !== process.env.PREVIEW_SECRET) {
    return new Response('You are not allowed to preview this page', { status: 403 })
  }

  if (!path) {
    return new Response('Insufficient search params', { status: 404 })
  }

  const safePath = getSafeRedirect({ fallbackTo: '', redirectTo: path })

  if (!safePath) {
    return new Response('This endpoint can only be used for relative previews', { status: 500 })
  }

  let user

  try {
    const authResult = await payload.auth({
      req: req as unknown as PayloadRequest,
      headers: req.headers,
    })
    user = authResult.user
  } catch (error) {
    payload.logger.error({ err: error }, 'Error verifying token for live preview')
    return new Response('You are not allowed to preview this page', { status: 403 })
  }

  const draft = await draftMode()

  if (!user) {
    draft.disable()
    return new Response('You are not allowed to preview this page', { status: 403 })
  }

  // You can add additional checks here to see if the user is allowed to preview this page

  draft.enable()

  redirect(safePath)
}

```


### src\app\(frontend)\next\seed\route.ts

```typescript
import { createLocalReq, getPayload } from 'payload'
import { seed } from '@/endpoints/seed'
import config from '@payload-config'
import { headers } from 'next/headers'

export const maxDuration = 60 // This function can run for a maximum of 60 seconds

export async function POST(): Promise<Response> {
  const payload = await getPayload({ config })
  const requestHeaders = await headers()

  // Authenticate by passing request headers
  const { user } = await payload.auth({ headers: requestHeaders })

  if (!user) {
    return new Response('Action forbidden.', { status: 403 })
  }

  try {
    // Create a Payload request object to pass to the Local API for transactions
    // At this point you should pass in a user, locale, and any other context you need for the Local API
    const payloadReq = await createLocalReq({ user }, payload)

    await seed({ payload, req: payloadReq })

    return Response.json({ success: true })
  } catch (e) {
    payload.logger.error({ err: e, message: 'Error seeding data' })
    return new Response('Error seeding data.', { status: 500 })
  }
}

```


### src\app\(frontend)\not-found.tsx

```tsx
import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="container py-28">
      <div className="prose max-w-none">
        <h1 style={{ marginBottom: 0 }}>404</h1>
        <p className="mb-4">This page could not be found.</p>
      </div>
      <Button asChild variant="default">
        <Link href="/">Go home</Link>
      </Button>
    </div>
  )
}

```


### src\app\(frontend)\page.tsx

```tsx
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
import { RenderHero } from '@/heros/RenderHero'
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
    <article className="pt-16 pb-24">
      <PageClient />

      {draft && <LivePreviewListener />}

      {/* Hero Section */}
      <HomePageHero />

      {/* Core Homepage Sections */}
      <WhatWeDoBlock />
      <ClientWorkBlock />
      <WeAreNovysideBlock />
      <FAQBlock />
      <HomeCTABlock />

      {/* CMS Blocks (if extra blocks are added in /admin) */}
      {page?.layout && page.layout.length > 0 && (
        <RenderBlocks blocks={page.layout} />
      )}
    </article>
  )
}

```


### src\app\(frontend)\posts\page\[pageNumber]\page.client.tsx

```tsx
'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

const PageClient: React.FC = () => {
  /* Force the header to be dark mode while we have an image behind it */
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('light')
  }, [setHeaderTheme])
  return <React.Fragment />
}

export default PageClient

```


### src\app\(frontend)\posts\page\[pageNumber]\page.tsx

```tsx
import type { Metadata } from 'next/types'

import { CollectionArchive } from '@/components/CollectionArchive'
import { PageRange } from '@/components/PageRange'
import { Pagination } from '@/components/Pagination'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import PageClient from './page.client'
import { notFound } from 'next/navigation'

export const revalidate = 600

type Args = {
  params: Promise<{
    pageNumber: string
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { pageNumber } = await paramsPromise
  const payload = await getPayload({ config: configPromise })

  const sanitizedPageNumber = Number(pageNumber)

  if (!Number.isInteger(sanitizedPageNumber)) notFound()

  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 12,
    page: sanitizedPageNumber,
    overrideAccess: false,
  })

  return (
    <div className="pt-24 pb-24">
      <PageClient />
      <div className="container mb-16">
        <div className="prose dark:prose-invert max-w-none">
          <h1>Posts</h1>
        </div>
      </div>

      <div className="container mb-8">
        <PageRange
          collection="posts"
          currentPage={posts.page}
          limit={12}
          totalDocs={posts.totalDocs}
        />
      </div>

      <CollectionArchive posts={posts.docs} />

      <div className="container">
        {posts?.page && posts?.totalPages > 1 && (
          <Pagination page={posts.page} totalPages={posts.totalPages} />
        )}
      </div>
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { pageNumber } = await paramsPromise
  return {
    title: `Payload Website Template Posts Page ${pageNumber || ''}`,
  }
}

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const { totalDocs } = await payload.count({
    collection: 'posts',
    overrideAccess: false,
  })

  const totalPages = Math.ceil(totalDocs / 10)

  const pages: { pageNumber: string }[] = []

  for (let i = 1; i <= totalPages; i++) {
    pages.push({ pageNumber: String(i) })
  }

  return pages
}

```


### src\app\(frontend)\posts\page.client.tsx

```tsx
'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

const PageClient: React.FC = () => {
  /* Force the header to be dark mode while we have an image behind it */
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('light')
  }, [setHeaderTheme])
  return <React.Fragment />
}

export default PageClient

```


### src\app\(frontend)\posts\page.tsx

```tsx
import type { Metadata } from 'next/types'

import { CollectionArchive } from '@/components/CollectionArchive'
import { PageRange } from '@/components/PageRange'
import { Pagination } from '@/components/Pagination'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import PageClient from './page.client'

export const dynamic = 'force-static'
export const revalidate = 600

export default async function Page() {
  const payload = await getPayload({ config: configPromise })

  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 12,
    overrideAccess: false,
    select: {
      title: true,
      slug: true,
      categories: true,
      meta: true,
    },
  })

  return (
    <div className="pt-24 pb-24">
      <PageClient />
      <div className="container mb-16">
        <div className="prose dark:prose-invert max-w-none">
          <h1>Posts</h1>
        </div>
      </div>

      <div className="container mb-8">
        <PageRange
          collection="posts"
          currentPage={posts.page}
          limit={12}
          totalDocs={posts.totalDocs}
        />
      </div>

      <CollectionArchive posts={posts.docs} />

      <div className="container">
        {posts.totalPages > 1 && posts.page && (
          <Pagination page={posts.page} totalPages={posts.totalPages} />
        )}
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: `Payload Website Template Posts`,
  }
}

```


### src\app\(frontend)\posts\[slug]\page.client.tsx

```tsx
'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

const PageClient: React.FC = () => {
  /* Force the header to be dark mode while we have an image behind it */
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('dark')
  }, [setHeaderTheme])
  return <React.Fragment />
}

export default PageClient

```


### src\app\(frontend)\posts\[slug]\page.tsx

```tsx
import type { Metadata } from 'next'

import { RelatedPosts } from '@/blocks/RelatedPosts/Component'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import RichText from '@/components/RichText'

import type { Post } from '@/payload-types'

import { PostHero } from '@/heros/PostHero'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.find({
    collection: 'posts',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = posts.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Post({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const url = '/posts/' + decodedSlug
  const post = await queryPostBySlug({ slug: decodedSlug })

  if (!post) return <PayloadRedirects url={url} />

  return (
    <article className="pt-16 pb-16">
      <PageClient />

      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <PostHero post={post} />

      <div className="flex flex-col items-center gap-4 pt-8">
        <div className="container">
          <RichText className="max-w-[48rem] mx-auto" data={post.content} enableGutter={false} />
          {post.relatedPosts && post.relatedPosts.length > 0 && (
            <RelatedPosts
              className="mt-12 max-w-[52rem] lg:grid lg:grid-cols-subgrid col-start-1 col-span-3 grid-rows-[2fr]"
              docs={post.relatedPosts.filter((post) => typeof post === 'object')}
            />
          )}
        </div>
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const post = await queryPostBySlug({ slug: decodedSlug })

  return generateMeta({ doc: post })
}

const queryPostBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'posts',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})

```


### src\app\(frontend)\search\page.client.tsx

```tsx
'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

const PageClient: React.FC = () => {
  /* Force the header to be dark mode while we have an image behind it */
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('light')
  }, [setHeaderTheme])
  return <React.Fragment />
}

export default PageClient

```


### src\app\(frontend)\search\page.tsx

```tsx
import type { Metadata } from 'next/types'

import { CollectionArchive } from '@/components/CollectionArchive'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import { Search } from '@/search/Component'
import PageClient from './page.client'
import { CardPostData } from '@/components/Card'

type Args = {
  searchParams: Promise<{
    q: string
  }>
}
export default async function Page({ searchParams: searchParamsPromise }: Args) {
  const { q: query } = await searchParamsPromise
  const payload = await getPayload({ config: configPromise })

  const posts = await payload.find({
    collection: 'search',
    depth: 1,
    limit: 12,
    select: {
      title: true,
      slug: true,
      categories: true,
      meta: true,
    },
    // pagination: false reduces overhead if you don't need totalDocs
    pagination: false,
    ...(query
      ? {
          where: {
            or: [
              {
                title: {
                  like: query,
                },
              },
              {
                'meta.description': {
                  like: query,
                },
              },
              {
                'meta.title': {
                  like: query,
                },
              },
              {
                slug: {
                  like: query,
                },
              },
            ],
          },
        }
      : {}),
  })

  return (
    <div className="pt-24 pb-24">
      <PageClient />
      <div className="container mb-16">
        <div className="prose dark:prose-invert max-w-none text-center">
          <h1 className="mb-8 lg:mb-16">Search</h1>

          <div className="max-w-[50rem] mx-auto">
            <Search />
          </div>
        </div>
      </div>

      {posts.totalDocs > 0 ? (
        <CollectionArchive posts={posts.docs as CardPostData[]} />
      ) : (
        <div className="container">No results found.</div>
      )}
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: `Payload Website Template Search`,
  }
}

```


### src\app\(frontend)\[slug]\page.client.tsx

```tsx
'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

const PageClient: React.FC = () => {
  /* Force the header to be dark mode while we have an image behind it */
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('light')
  }, [setHeaderTheme])
  return <React.Fragment />
}

export default PageClient

```


### src\app\(frontend)\[slug]\page.tsx

```tsx
import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import { homeStatic } from '@/endpoints/seed/home-static'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const pages = await payload.find({
    collection: 'pages',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = pages.docs
    ?.filter((doc) => {
      return doc.slug !== 'home'
    })
    .map(({ slug }) => {
      return { slug }
    })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = 'home' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const url = '/' + decodedSlug
  let page: RequiredDataFromCollectionSlug<'pages'> | null

  page = await queryPageBySlug({
    slug: decodedSlug,
  })

  // Remove this code once your website is seeded
  if (!page && slug === 'home') {
    page = homeStatic
  }

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  const { hero, layout } = page

  return (
    <article className="pt-16 pb-24">
      <PageClient />
      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = 'home' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const page = await queryPageBySlug({
    slug: decodedSlug,
  })

  return generateMeta({ doc: page })
}

const queryPageBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})

```


### src\app\(payload)\admin\importMap.js

```javascript
import { RscEntryLexicalCell as RscEntryLexicalCell_44fe37237e0ebf4470c9990d8cb7b07e } from '@payloadcms/richtext-lexical/rsc'
import { RscEntryLexicalField as RscEntryLexicalField_44fe37237e0ebf4470c9990d8cb7b07e } from '@payloadcms/richtext-lexical/rsc'
import { LexicalDiffComponent as LexicalDiffComponent_44fe37237e0ebf4470c9990d8cb7b07e } from '@payloadcms/richtext-lexical/rsc'
import { InlineToolbarFeatureClient as InlineToolbarFeatureClient_e70f5e05f09f93e00b997edb1ef0c864 } from '@payloadcms/richtext-lexical/client'
import { FixedToolbarFeatureClient as FixedToolbarFeatureClient_e70f5e05f09f93e00b997edb1ef0c864 } from '@payloadcms/richtext-lexical/client'
import { HeadingFeatureClient as HeadingFeatureClient_e70f5e05f09f93e00b997edb1ef0c864 } from '@payloadcms/richtext-lexical/client'
import { ParagraphFeatureClient as ParagraphFeatureClient_e70f5e05f09f93e00b997edb1ef0c864 } from '@payloadcms/richtext-lexical/client'
import { UnderlineFeatureClient as UnderlineFeatureClient_e70f5e05f09f93e00b997edb1ef0c864 } from '@payloadcms/richtext-lexical/client'
import { BoldFeatureClient as BoldFeatureClient_e70f5e05f09f93e00b997edb1ef0c864 } from '@payloadcms/richtext-lexical/client'
import { ItalicFeatureClient as ItalicFeatureClient_e70f5e05f09f93e00b997edb1ef0c864 } from '@payloadcms/richtext-lexical/client'
import { LinkFeatureClient as LinkFeatureClient_e70f5e05f09f93e00b997edb1ef0c864 } from '@payloadcms/richtext-lexical/client'
import { OverviewComponent as OverviewComponent_a8a977ebc872c5d5ea7ee689724c0860 } from '@payloadcms/plugin-seo/client'
import { MetaTitleComponent as MetaTitleComponent_a8a977ebc872c5d5ea7ee689724c0860 } from '@payloadcms/plugin-seo/client'
import { MetaImageComponent as MetaImageComponent_a8a977ebc872c5d5ea7ee689724c0860 } from '@payloadcms/plugin-seo/client'
import { MetaDescriptionComponent as MetaDescriptionComponent_a8a977ebc872c5d5ea7ee689724c0860 } from '@payloadcms/plugin-seo/client'
import { PreviewComponent as PreviewComponent_a8a977ebc872c5d5ea7ee689724c0860 } from '@payloadcms/plugin-seo/client'
import { SlugField as SlugField_2b8867833a34864a02ddf429b0728a40 } from '@payloadcms/next/client'
import { HorizontalRuleFeatureClient as HorizontalRuleFeatureClient_e70f5e05f09f93e00b997edb1ef0c864 } from '@payloadcms/richtext-lexical/client'
import { BlocksFeatureClient as BlocksFeatureClient_e70f5e05f09f93e00b997edb1ef0c864 } from '@payloadcms/richtext-lexical/client'
import { FolderTableCell as FolderTableCell_f9c02e79a4aed9a3924487c0cd4cafb1 } from '@payloadcms/next/rsc'
import { FolderField as FolderField_f9c02e79a4aed9a3924487c0cd4cafb1 } from '@payloadcms/next/rsc'
import { LinkToDoc as LinkToDoc_aead06e4cbf6b2620c5c51c9ab283634 } from '@payloadcms/plugin-search/client'
import { ReindexButton as ReindexButton_aead06e4cbf6b2620c5c51c9ab283634 } from '@payloadcms/plugin-search/client'
import { FolderTypeField as FolderTypeField_2b8867833a34864a02ddf429b0728a40 } from '@payloadcms/next/client'
import { RowLabel as RowLabel_ec255a65fa6fa8d1faeb09cf35284224 } from '@/Header/RowLabel'
import { RowLabel as RowLabel_1f6ff6ff633e3695d348f4f3c58f1466 } from '@/Footer/RowLabel'
import { default as default_1a7510af427896d367a49dbf838d2de6 } from '@/components/BeforeDashboard'
import { default as default_8a7ab0eb7ab5c511aba12e68480bfe5e } from '@/components/BeforeLogin'
import { CollectionCards as CollectionCards_f9c02e79a4aed9a3924487c0cd4cafb1 } from '@payloadcms/next/rsc'
import { S3ClientUploadHandler as S3ClientUploadHandler_f97aa6c64367fa259c5bc0567239ef24 } from '@payloadcms/storage-s3/client'

/** @type import('payload').ImportMap */
export const importMap = {
  "@payloadcms/richtext-lexical/rsc#RscEntryLexicalCell": RscEntryLexicalCell_44fe37237e0ebf4470c9990d8cb7b07e,
  "@payloadcms/richtext-lexical/rsc#RscEntryLexicalField": RscEntryLexicalField_44fe37237e0ebf4470c9990d8cb7b07e,
  "@payloadcms/richtext-lexical/rsc#LexicalDiffComponent": LexicalDiffComponent_44fe37237e0ebf4470c9990d8cb7b07e,
  "@payloadcms/richtext-lexical/client#InlineToolbarFeatureClient": InlineToolbarFeatureClient_e70f5e05f09f93e00b997edb1ef0c864,
  "@payloadcms/richtext-lexical/client#FixedToolbarFeatureClient": FixedToolbarFeatureClient_e70f5e05f09f93e00b997edb1ef0c864,
  "@payloadcms/richtext-lexical/client#HeadingFeatureClient": HeadingFeatureClient_e70f5e05f09f93e00b997edb1ef0c864,
  "@payloadcms/richtext-lexical/client#ParagraphFeatureClient": ParagraphFeatureClient_e70f5e05f09f93e00b997edb1ef0c864,
  "@payloadcms/richtext-lexical/client#UnderlineFeatureClient": UnderlineFeatureClient_e70f5e05f09f93e00b997edb1ef0c864,
  "@payloadcms/richtext-lexical/client#BoldFeatureClient": BoldFeatureClient_e70f5e05f09f93e00b997edb1ef0c864,
  "@payloadcms/richtext-lexical/client#ItalicFeatureClient": ItalicFeatureClient_e70f5e05f09f93e00b997edb1ef0c864,
  "@payloadcms/richtext-lexical/client#LinkFeatureClient": LinkFeatureClient_e70f5e05f09f93e00b997edb1ef0c864,
  "@payloadcms/plugin-seo/client#OverviewComponent": OverviewComponent_a8a977ebc872c5d5ea7ee689724c0860,
  "@payloadcms/plugin-seo/client#MetaTitleComponent": MetaTitleComponent_a8a977ebc872c5d5ea7ee689724c0860,
  "@payloadcms/plugin-seo/client#MetaImageComponent": MetaImageComponent_a8a977ebc872c5d5ea7ee689724c0860,
  "@payloadcms/plugin-seo/client#MetaDescriptionComponent": MetaDescriptionComponent_a8a977ebc872c5d5ea7ee689724c0860,
  "@payloadcms/plugin-seo/client#PreviewComponent": PreviewComponent_a8a977ebc872c5d5ea7ee689724c0860,
  "@payloadcms/next/client#SlugField": SlugField_2b8867833a34864a02ddf429b0728a40,
  "@payloadcms/richtext-lexical/client#HorizontalRuleFeatureClient": HorizontalRuleFeatureClient_e70f5e05f09f93e00b997edb1ef0c864,
  "@payloadcms/richtext-lexical/client#BlocksFeatureClient": BlocksFeatureClient_e70f5e05f09f93e00b997edb1ef0c864,
  "@payloadcms/next/rsc#FolderTableCell": FolderTableCell_f9c02e79a4aed9a3924487c0cd4cafb1,
  "@payloadcms/next/rsc#FolderField": FolderField_f9c02e79a4aed9a3924487c0cd4cafb1,
  "@payloadcms/plugin-search/client#LinkToDoc": LinkToDoc_aead06e4cbf6b2620c5c51c9ab283634,
  "@payloadcms/plugin-search/client#ReindexButton": ReindexButton_aead06e4cbf6b2620c5c51c9ab283634,
  "@payloadcms/next/client#FolderTypeField": FolderTypeField_2b8867833a34864a02ddf429b0728a40,
  "@/Header/RowLabel#RowLabel": RowLabel_ec255a65fa6fa8d1faeb09cf35284224,
  "@/Footer/RowLabel#RowLabel": RowLabel_1f6ff6ff633e3695d348f4f3c58f1466,
  "@/components/BeforeDashboard#default": default_1a7510af427896d367a49dbf838d2de6,
  "@/components/BeforeLogin#default": default_8a7ab0eb7ab5c511aba12e68480bfe5e,
  "@payloadcms/next/rsc#CollectionCards": CollectionCards_f9c02e79a4aed9a3924487c0cd4cafb1,
  "@payloadcms/storage-s3/client#S3ClientUploadHandler": S3ClientUploadHandler_f97aa6c64367fa259c5bc0567239ef24
}

```


### src\app\(payload)\admin\[[...segments]]\not-found.tsx

```tsx
/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */
import type { Metadata } from 'next'

import config from '@payload-config'
import { NotFoundPage, generatePageMetadata } from '@payloadcms/next/views'
import { importMap } from '../importMap'

type Args = {
  params: Promise<{
    segments: string[]
  }>
  searchParams: Promise<{
    [key: string]: string | string[]
  }>
}

export const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata> =>
  generatePageMetadata({ config, params, searchParams })

const NotFound = ({ params, searchParams }: Args) =>
  NotFoundPage({ config, params, searchParams, importMap })

export default NotFound

```


### src\app\(payload)\admin\[[...segments]]\page.tsx

```tsx
/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */
import type { Metadata } from 'next'

import config from '@payload-config'
import { RootPage, generatePageMetadata } from '@payloadcms/next/views'
import { importMap } from '../importMap'

type Args = {
  params: Promise<{
    segments: string[]
  }>
  searchParams: Promise<{
    [key: string]: string | string[]
  }>
}

export const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata> =>
  generatePageMetadata({ config, params, searchParams })

const Page = ({ params, searchParams }: Args) =>
  RootPage({ config, params, searchParams, importMap })

export default Page

```


### src\app\(payload)\api\graphql\route.ts

```typescript
/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */
import config from '@payload-config'
import { GRAPHQL_POST, REST_OPTIONS } from '@payloadcms/next/routes'

export const POST = GRAPHQL_POST(config)

export const OPTIONS = REST_OPTIONS(config)

```


### src\app\(payload)\api\graphql-playground\route.ts

```typescript
/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */
import config from '@payload-config'
import '@payloadcms/next/css'
import { GRAPHQL_PLAYGROUND_GET } from '@payloadcms/next/routes'

export const GET = GRAPHQL_PLAYGROUND_GET(config)

```


### src\app\(payload)\api\[...slug]\route.ts

```typescript
/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */
import config from '@payload-config'
import '@payloadcms/next/css'
import {
  REST_DELETE,
  REST_GET,
  REST_OPTIONS,
  REST_PATCH,
  REST_POST,
  REST_PUT,
} from '@payloadcms/next/routes'

export const GET = REST_GET(config)
export const POST = REST_POST(config)
export const DELETE = REST_DELETE(config)
export const PATCH = REST_PATCH(config)

export const PUT = REST_PUT(config)
export const OPTIONS = REST_OPTIONS(config)

```


### src\app\(payload)\layout.tsx

```tsx
/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */
import config from '@payload-config'
import '@payloadcms/next/css'
import type { ServerFunctionClient } from 'payload'
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import React from 'react'

import { importMap } from './admin/importMap.js'
import './custom.scss'

type Args = {
  children: React.ReactNode
}

const serverFunction: ServerFunctionClient = async function (args) {
  'use server'
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  })
}

const Layout = ({ children }: Args) => (
  <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
    {children}
  </RootLayout>
)

export default Layout

```


### src\blocks\ArchiveBlock\Component.tsx

```tsx
import type { Post, ArchiveBlock as ArchiveBlockProps } from '@/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import RichText from '@/components/RichText'

import { CollectionArchive } from '@/components/CollectionArchive'

export const ArchiveBlock: React.FC<
  ArchiveBlockProps & {
    id?: string
  }
> = async (props) => {
  const { id, categories, introContent, limit: limitFromProps, populateBy, selectedDocs } = props

  const limit = limitFromProps || 3

  let posts: Post[] = []

  if (populateBy === 'collection') {
    const payload = await getPayload({ config: configPromise })

    const flattenedCategories = categories?.map((category) => {
      if (typeof category === 'object') return category.id
      else return category
    })

    const fetchedPosts = await payload.find({
      collection: 'posts',
      depth: 1,
      limit,
      ...(flattenedCategories && flattenedCategories.length > 0
        ? {
            where: {
              categories: {
                in: flattenedCategories,
              },
            },
          }
        : {}),
    })

    posts = fetchedPosts.docs
  } else {
    if (selectedDocs?.length) {
      const filteredSelectedPosts = selectedDocs.map((post) => {
        if (typeof post.value === 'object') return post.value
      }) as Post[]

      posts = filteredSelectedPosts
    }
  }

  return (
    <div className="my-16" id={`block-${id}`}>
      {introContent && (
        <div className="container mb-16">
          <RichText className="ms-0 max-w-[48rem]" data={introContent} enableGutter={false} />
        </div>
      )}
      <CollectionArchive posts={posts} />
    </div>
  )
}

```


### src\blocks\ArchiveBlock\config.ts

```typescript
import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const Archive: Block = {
  slug: 'archive',
  interfaceName: 'ArchiveBlock',
  fields: [
    {
      name: 'introContent',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: 'Intro Content',
    },
    {
      name: 'populateBy',
      type: 'select',
      defaultValue: 'collection',
      options: [
        {
          label: 'Collection',
          value: 'collection',
        },
        {
          label: 'Individual Selection',
          value: 'selection',
        },
      ],
    },
    {
      name: 'relationTo',
      type: 'select',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'collection',
      },
      defaultValue: 'posts',
      label: 'Collections To Show',
      options: [
        {
          label: 'Posts',
          value: 'posts',
        },
      ],
    },
    {
      name: 'categories',
      type: 'relationship',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'collection',
      },
      hasMany: true,
      label: 'Categories To Show',
      relationTo: 'categories',
    },
    {
      name: 'limit',
      type: 'number',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'collection',
        step: 1,
      },
      defaultValue: 10,
      label: 'Limit',
    },
    {
      name: 'selectedDocs',
      type: 'relationship',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'selection',
      },
      hasMany: true,
      label: 'Selection',
      relationTo: ['posts'],
    },
  ],
  labels: {
    plural: 'Archives',
    singular: 'Archive',
  },
}

```


### src\blocks\Banner\Component.tsx

```tsx
import type { BannerBlock as BannerBlockProps } from 'src/payload-types'

import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'

type Props = {
  className?: string
} & BannerBlockProps

export const BannerBlock: React.FC<Props> = ({ className, content, style }) => {
  return (
    <div className={cn('mx-auto my-8 w-full', className)}>
      <div
        className={cn('border py-3 px-6 flex items-center rounded', {
          'border-border bg-card': style === 'info',
          'border-error bg-error/30': style === 'error',
          'border-success bg-success/30': style === 'success',
          'border-warning bg-warning/30': style === 'warning',
        })}
      >
        <RichText data={content} enableGutter={false} enableProse={false} />
      </div>
    </div>
  )
}

```


### src\blocks\Banner\config.ts

```typescript
import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const Banner: Block = {
  slug: 'banner',
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'info',
      options: [
        { label: 'Info', value: 'info' },
        { label: 'Warning', value: 'warning' },
        { label: 'Error', value: 'error' },
        { label: 'Success', value: 'success' },
      ],
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
      label: false,
      required: true,
    },
  ],
  interfaceName: 'BannerBlock',
}

```


### src\blocks\CallToAction\Component.tsx

```tsx
import React from 'react'

import type { CallToActionBlock as CTABlockProps } from '@/payload-types'

import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'

export const CallToActionBlock: React.FC<CTABlockProps> = ({ links, richText }) => {
  return (
    <div className="container">
      <div className="bg-card rounded border-border border p-4 flex flex-col gap-8 md:flex-row md:justify-between md:items-center">
        <div className="max-w-[48rem] flex items-center">
          {richText && <RichText className="mb-0" data={richText} enableGutter={false} />}
        </div>
        <div className="flex flex-col gap-8">
          {(links || []).map(({ link }, i) => {
            return <CMSLink key={i} size="lg" {...link} />
          })}
        </div>
      </div>
    </div>
  )
}

```


### src\blocks\CallToAction\config.ts

```typescript
import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { linkGroup } from '../../fields/linkGroup'

export const CallToAction: Block = {
  slug: 'cta',
  interfaceName: 'CallToActionBlock',
  fields: [
    {
      name: 'richText',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: false,
    },
    linkGroup({
      appearances: ['default', 'outline'],
      overrides: {
        maxRows: 2,
      },
    }),
  ],
  labels: {
    plural: 'Calls to Action',
    singular: 'Call to Action',
  },
}

```


### src\blocks\ClientWork\Component.tsx

```tsx
'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Globe2 } from 'lucide-react'

export type ProjectItem = {
  title: string
  category?: string | null
  location?: string | null
  description?: string | null
  tags?: string | null
  href?: string | null
}

export type ClientWorkBlockProps = {
  eyebrow?: string | null
  headline?: string | null
  subhead?: string | null
  projects?: ProjectItem[] | null
}

const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    title: 'Bread Of Life Discipleship',
    category: 'Web Design & Engineering',
    location: 'Nairobi, Kenya',
    description:
      'A modern, mobile-first web presence built for a growing Nairobi congregation. Engineered with instant load times and zero-friction giving workflows.',
    tags: 'Mobile-first, Sub-second, Digital Giving',
    href: '/work/bold-church',
  },
  {
    title: 'Brait Consulting',
    category: 'Multi-Region Architecture',
    location: 'East Africa',
    description:
      'A multi-region East Africa consulting platform with intelligent geo-based content routing across cross-border markets.',
    tags: 'Geo-routing, Localization, Enterprise UX',
    href: '/work/brait-consulting',
  },
  {
    title: 'Alecha',
    category: 'Brand Identity & Strategy',
    location: 'Global',
    description:
      'Full brand identity system: naming architecture, trademark clearance, kinetic logo system, and digital brand guidelines for a sister agency.',
    tags: 'Naming, Trademark, Kinetic Identity',
    href: '/work/alecha',
  },
  {
    title: 'Executive Crystal Scissors',
    category: 'Brand Campaign & Visual Direction',
    location: 'Eldoret, Kenya',
    description:
      'High-velocity social media brand campaign and premium poster design series engineered to elevate market positioning for a premier spa.',
    tags: 'Visual Assets, Campaign Strategy, Positioning',
    href: '/work/executive-crystal-scissors',
  },
]

export const ClientWorkBlock: React.FC<ClientWorkBlockProps> = ({
  eyebrow = 'CLIENT WORK',
  headline = 'Design and engineering in practice.',
  subhead = 'Every project below is real work, for real African businesses, currently live and competing on a global standard.',
  projects,
}) => {
  const activeProjects = projects && projects.length > 0 ? projects : DEFAULT_PROJECTS

  return (
    <section className="relative w-full py-20 md:py-32 bg-[#0A0A0A] text-white border-t border-[#1C1C1C]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div className="max-w-2xl">
            <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-[#E85400] mb-4">
              {eyebrow || 'CLIENT WORK'}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
              {headline || 'Design and engineering in practice.'}
            </h2>
            <p className="text-base md:text-xl text-[#A8A8A8] leading-relaxed">
              {subhead ||
                'Every project below is real work, for real African businesses, currently live and competing on a global standard.'}
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 self-start md:self-end text-sm font-semibold text-white hover:text-[#E85400] transition-colors border-b border-[#2E2E2E] pb-1 hover:border-[#E85400]"
          >
            <span>See all case studies</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 2x2 Editorial Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {activeProjects.map((project, idx) => {
            const indexStr = `0${idx + 1}`
            const tagList = project.tags ? project.tags.split(',').map((t) => t.trim()) : []
            const targetHref = project.href || '/work'

            return (
              <Link
                key={project.title || idx}
                href={targetHref}
                className="group relative flex flex-col justify-between rounded-2xl bg-[#1C1C1C] border border-[#2E2E2E] p-8 md:p-10 transition-all duration-300 hover:border-[#E85400]/70 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#E85400]/10"
              >
                {/* Visual Accent Container / Card Header */}
                <div className="mb-8">
                  <div className="flex items-center justify-between text-xs mb-8">
                    <span className="font-mono text-[#E85400] tracking-wider font-semibold">
                      [{indexStr} / 04]
                    </span>
                    {project.location && (
                      <span className="inline-flex items-center gap-1.5 text-[#A8A8A8] bg-[#0A0A0A]/60 px-3 py-1 rounded-full border border-[#2E2E2E]">
                        <Globe2 className="h-3.5 w-3.5 text-[#C47015]" />
                        {project.location}
                      </span>
                    )}
                  </div>

                  {project.category && (
                    <span className="text-xs uppercase tracking-widest font-semibold text-[#C47015] mb-3 block">
                      {project.category}
                    </span>
                  )}

                  <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-[#E85400] transition-colors mb-4 flex items-center justify-between">
                    <span>{project.title}</span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#A8A8A8] group-hover:text-[#E85400] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </h3>

                  {project.description && (
                    <p className="text-sm md:text-base text-[#A8A8A8] leading-relaxed mb-6">
                      {project.description}
                    </p>
                  )}
                </div>

                {/* Tags / Technical Badges */}
                {tagList.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-6 border-t border-[#2E2E2E]/60 mt-auto">
                    {tagList.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-[#A8A8A8] bg-[#0A0A0A] px-2.5 py-1 rounded border border-[#2E2E2E] group-hover:border-[#E85400]/30 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}


```


### src\blocks\ClientWork\config.ts

```typescript
import type { Block } from 'payload'
import { backgroundColorField } from '@/fields/backgroundColor'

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
      name: 'projects',
      type: 'array',
      label: 'Projects',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Client / Project Name',
        },
        {
          name: 'category',
          type: 'text',
          label: 'Category Tag (e.g. Web Engineering)',
        },
        {
          name: 'location',
          type: 'text',
          label: 'Location / Market (e.g. Nairobi, Kenya)',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Summary / Impact',
        },
        {
          name: 'tags',
          type: 'text',
          label: 'Highlights (comma separated, e.g. Mobile-first, Sub-second)',
        },
        {
          name: 'href',
          type: 'text',
          label: 'Case Study URL (e.g. /work/bold-church)',
        },
      ],
    },
  ],
}


```


### src\blocks\Code\Component.client.tsx

```tsx
'use client'
import { Highlight, themes } from 'prism-react-renderer'
import React from 'react'
import { CopyButton } from './CopyButton'

type Props = {
  code: string
  language?: string
}

export const Code: React.FC<Props> = ({ code, language = '' }) => {
  if (!code) return null

  return (
    <Highlight code={code} language={language} theme={themes.vsDark}>
      {({ getLineProps, getTokenProps, tokens }) => (
        <pre className="bg-black p-4 border text-xs border-border rounded overflow-x-auto">
          {tokens.map((line, i) => (
            <div key={i} {...getLineProps({ className: 'table-row', line })}>
              <span className="table-cell select-none text-right text-white/25">{i + 1}</span>
              <span className="table-cell pl-4">
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </span>
            </div>
          ))}
          <CopyButton code={code} />
        </pre>
      )}
    </Highlight>
  )
}

```


### src\blocks\Code\Component.tsx

```tsx
import React from 'react'

import { Code } from './Component.client'

export type CodeBlockProps = {
  code: string
  language?: string
  blockType: 'code'
}

type Props = CodeBlockProps & {
  className?: string
}

export const CodeBlock: React.FC<Props> = ({ className, code, language }) => {
  return (
    <div className={[className, 'not-prose'].filter(Boolean).join(' ')}>
      <Code code={code} language={language} />
    </div>
  )
}

```


### src\blocks\Code\config.ts

```typescript
import type { Block } from 'payload'

export const Code: Block = {
  slug: 'code',
  interfaceName: 'CodeBlock',
  fields: [
    {
      name: 'language',
      type: 'select',
      defaultValue: 'typescript',
      options: [
        {
          label: 'Typescript',
          value: 'typescript',
        },
        {
          label: 'Javascript',
          value: 'javascript',
        },
        {
          label: 'CSS',
          value: 'css',
        },
      ],
    },
    {
      name: 'code',
      type: 'code',
      label: false,
      required: true,
    },
  ],
}

```


### src\blocks\Code\CopyButton.tsx

```tsx
'use client'
import { Button } from '@/components/ui/button'
import { CopyIcon } from '@payloadcms/ui/icons/Copy'
import { useState } from 'react'

export function CopyButton({ code }: { code: string }) {
  const [text, setText] = useState('Copy')

  function updateCopyStatus() {
    if (text === 'Copy') {
      setText(() => 'Copied!')
      setTimeout(() => {
        setText(() => 'Copy')
      }, 1000)
    }
  }

  return (
    <div className="flex justify-end align-middle">
      <Button
        className="flex gap-1"
        variant={'secondary'}
        onClick={async () => {
          await navigator.clipboard.writeText(code)
          updateCopyStatus()
        }}
      >
        <p>{text}</p>
        <CopyIcon />
      </Button>
    </div>
  )
}

```


### src\blocks\Content\Component.tsx

```tsx
import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'

import type { ContentBlock as ContentBlockProps } from '@/payload-types'

import { CMSLink } from '../../components/Link'

export const ContentBlock: React.FC<ContentBlockProps> = (props) => {
  const { columns } = props

  const colsSpanClasses = {
    full: '12',
    half: '6',
    oneThird: '4',
    twoThirds: '8',
  }

  return (
    <div className="container my-16">
      <div className="grid grid-cols-4 lg:grid-cols-12 gap-y-8 gap-x-16">
        {columns &&
          columns.length > 0 &&
          columns.map((col, index) => {
            const { enableLink, link, richText, size } = col

            return (
              <div
                className={cn(`col-span-4 lg:col-span-${colsSpanClasses[size!]}`, {
                  'md:col-span-2': size !== 'full',
                })}
                key={index}
              >
                {richText && <RichText data={richText} enableGutter={false} />}

                {enableLink && <CMSLink {...link} />}
              </div>
            )
          })}
      </div>
    </div>
  )
}

```


### src\blocks\Content\config.ts

```typescript
import type { Block, Field } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { link } from '@/fields/link'

const columnFields: Field[] = [
  {
    name: 'size',
    type: 'select',
    defaultValue: 'oneThird',
    options: [
      {
        label: 'One Third',
        value: 'oneThird',
      },
      {
        label: 'Half',
        value: 'half',
      },
      {
        label: 'Two Thirds',
        value: 'twoThirds',
      },
      {
        label: 'Full',
        value: 'full',
      },
    ],
  },
  {
    name: 'richText',
    type: 'richText',
    editor: lexicalEditor({
      features: ({ rootFeatures }) => {
        return [
          ...rootFeatures,
          HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ]
      },
    }),
    label: false,
  },
  {
    name: 'enableLink',
    type: 'checkbox',
  },
  link({
    overrides: {
      admin: {
        condition: (_data, siblingData) => {
          return Boolean(siblingData?.enableLink)
        },
      },
    },
  }),
]

export const Content: Block = {
  slug: 'content',
  interfaceName: 'ContentBlock',
  fields: [
    {
      name: 'columns',
      type: 'array',
      admin: {
        initCollapsed: true,
      },
      fields: columnFields,
    },
  ],
}

```


### src\blocks\FAQ\Component.tsx

```tsx
'use client'

import React, { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

export type FAQItem = {
  question: string
  answer: string
}

export type FAQBlockProps = {
  eyebrow?: string | null
  headline?: string | null
  subhead?: string | null
  items?: FAQItem[] | null
}

const DEFAULT_FAQS: FAQItem[] = [
  {
    question: 'What does Novyside specialize in?',
    answer:
      'High-performance website design and development, premium brand identity, SEO, and ongoing web hosting — built for African businesses that need to look and perform like a global operation.',
  },
  {
    question: 'Who do you work with?',
    answer:
      'Ambitious startup founders, established enterprises modernizing an outdated digital presence, and the investors and partners who back them.',
  },
  {
    question: 'What services do you offer?',
    answer:
      'Seven, grouped into three areas. Design & Build: Website Design & Development, Graphic & 3D Design, Brand Strategy. Growth: Digital Marketing, SEO. Infrastructure: Web Hosting, Web Maintenance & Care.',
  },
  {
    question: 'How is Novyside different from other agencies?',
    answer:
      'We’re a boutique, not a factory. You get direct access to the people building your platform — not an account manager relaying messages to a production queue.',
  },
  {
    question: 'What technologies do you use?',
    answer:
      'Next.js, TypeScript, Tailwind CSS, Payload CMS, Node.js, and Python where automation is involved. We choose tools that fit the project, not the other way around.',
  },
  {
    question: 'Do you provide hosting and support after launch?',
    answer:
      'Yes. Web Hosting and Web Maintenance & Care are two of our seven core services — one keeps you online, the other keeps you current. Both are built into how we work, not an afterthought.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Depends on scope. A brand identity or marketing site typically runs 3–6 weeks; a full platform build runs longer. Every project is scoped before work starts, so timelines are clear from day one.',
  },
  {
    question: 'Do you work with clients outside Kenya?',
    answer:
      'Yes — including diaspora-owned businesses and international teams building for the African market.',
  },
  {
    question: 'How do you price projects?',
    answer:
      'Project-based, scoped after a discovery call. Every proposal includes clear deliverables, timeline anchors, and transparent investment tiers.',
  },
  {
    question: 'Can you redesign an existing website or outdated brand?',
    answer:
      'Yes — this is a large part of the work. We start with an audit, then build the roadmap to bring the platform up to a global standard.',
  },
  {
    question: 'Do you offer identity work without a website, or a website without identity work?',
    answer:
      'Yes to both — though most clients see the biggest lift when the two are engineered together.',
  },
  {
    question: 'Where is Novyside based?',
    answer:
      'Nairobi, Kenya — building for clients across Africa and internationally.',
  },
]

export const FAQBlock: React.FC<FAQBlockProps> = ({
  eyebrow = 'FREQUENTLY ASKED QUESTIONS',
  headline = 'Straight answers. Zero jargon.',
  subhead = 'Everything you need to know about our partnership model, technical capabilities, and how we work.',
  items,
}) => {
  const activeFaqs = items && items.length > 0 ? items : DEFAULT_FAQS
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <section className="relative w-full py-20 md:py-32 bg-[#0A0A0A] text-white border-t border-[#1C1C1C]">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-[#E85400] mb-4">
            {eyebrow || 'FREQUENTLY ASKED QUESTIONS'}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            {headline || 'Straight answers. Zero jargon.'}
          </h2>
          <p className="text-base md:text-lg text-[#A8A8A8] leading-relaxed">
            {subhead ||
              'Everything you need to know about our partnership model, technical capabilities, and how we work.'}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {activeFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx

            return (
              <div
                key={faq.question || idx}
                className="rounded-xl bg-[#1C1C1C] border border-[#2E2E2E] overflow-hidden transition-colors duration-200 hover:border-[#E85400]/40"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-6 md:p-7 text-left font-bold text-lg md:text-xl text-white gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85400]"
                  aria-expanded={isOpen}
                >
                  <span className="flex-1">{faq.question}</span>
                  <span className="shrink-0 p-1 rounded-full bg-[#0A0A0A] text-[#E85400] border border-[#2E2E2E]">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 md:px-7 md:pb-7 text-[#A8A8A8] text-sm md:text-base leading-relaxed border-t border-[#2E2E2E]/50 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


```


### src\blocks\FAQ\config.ts

```typescript
import type { Block } from 'payload'

export const FAQ: Block = {
  slug: 'faq',
  interfaceName: 'FAQBlock',
  labels: {
    singular: 'FAQ Section',
    plural: 'FAQ Sections',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'FREQUENTLY ASKED QUESTIONS',
      label: 'Eyebrow',
    },
    {
      name: 'headline',
      type: 'text',
      defaultValue: 'Straight answers. Zero jargon.',
      label: 'Headline',
    },
    {
      name: 'subhead',
      type: 'textarea',
      defaultValue:
        'Everything you need to know about our partnership model, technical capabilities, and how we work.',
      label: 'Subhead',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Questions & Answers',
      fields: [
        {
          name: 'question',
          type: 'text',
          required: true,
          label: 'Question',
        },
        {
          name: 'answer',
          type: 'textarea',
          required: true,
          label: 'Answer',
        },
      ],
    },
  ],
}


```


### src\blocks\Form\Checkbox\index.tsx

```tsx
import type { CheckboxField } from '@payloadcms/plugin-form-builder/types'
import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'

import { useFormContext } from 'react-hook-form'

import { Checkbox as CheckboxUi } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import React from 'react'

import { Error } from '../Error'
import { Width } from '../Width'

export const Checkbox: React.FC<
  CheckboxField & {
    errors: Partial<FieldErrorsImpl>
    register: UseFormRegister<FieldValues>
  }
> = ({ name, defaultValue, errors, label, register, required, width }) => {
  const props = register(name, { required: required })
  const { setValue } = useFormContext()

  return (
    <Width width={width}>
      <div className="flex items-center gap-2">
        <CheckboxUi
          defaultChecked={defaultValue}
          id={name}
          {...props}
          onCheckedChange={(checked) => {
            setValue(props.name, checked)
          }}
        />
        <Label htmlFor={name}>
          {required && (
            <span className="required">
              * <span className="sr-only">(required)</span>
            </span>
          )}
          {label}
        </Label>
      </div>
      {errors[name] && <Error name={name} />}
    </Width>
  )
}

```


### src\blocks\Form\Component.tsx

```tsx
'use client'
import type { FormFieldBlock, Form as FormType } from '@payloadcms/plugin-form-builder/types'

import { useRouter } from 'next/navigation'
import React, { useCallback, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import RichText from '@/components/RichText'
import { Button } from '@/components/ui/button'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import { fields } from './fields'
import { getClientSideURL } from '@/utilities/getURL'

export type FormBlockType = {
  blockName?: string
  blockType?: 'formBlock'
  enableIntro: boolean
  form: FormType
  introContent?: DefaultTypedEditorState
}

export const FormBlock: React.FC<
  {
    id?: string
  } & FormBlockType
> = (props) => {
  const {
    enableIntro,
    form: formFromProps,
    form: { id: formID, confirmationMessage, confirmationType, redirect, submitButtonLabel } = {},
    introContent,
  } = props

  const formMethods = useForm({
    defaultValues: formFromProps.fields,
  })
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
  } = formMethods

  const [isLoading, setIsLoading] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState<boolean>()
  const [error, setError] = useState<{ message: string; status?: string } | undefined>()
  const router = useRouter()

  const onSubmit = useCallback(
    (data: FormFieldBlock[]) => {
      let loadingTimerID: ReturnType<typeof setTimeout>
      const submitForm = async () => {
        setError(undefined)

        const dataToSend = Object.entries(data).map(([name, value]) => ({
          field: name,
          value,
        }))

        // delay loading indicator by 1s
        loadingTimerID = setTimeout(() => {
          setIsLoading(true)
        }, 1000)

        try {
          const req = await fetch(`${getClientSideURL()}/api/form-submissions`, {
            body: JSON.stringify({
              form: formID,
              submissionData: dataToSend,
            }),
            headers: {
              'Content-Type': 'application/json',
            },
            method: 'POST',
          })

          const res = await req.json()

          clearTimeout(loadingTimerID)

          if (req.status >= 400) {
            setIsLoading(false)

            setError({
              message: res.errors?.[0]?.message || 'Internal Server Error',
              status: res.status,
            })

            return
          }

          setIsLoading(false)
          setHasSubmitted(true)

          if (confirmationType === 'redirect' && redirect) {
            const { url } = redirect

            const redirectUrl = url

            if (redirectUrl) router.push(redirectUrl)
          }
        } catch (err) {
          console.warn(err)
          setIsLoading(false)
          setError({
            message: 'Something went wrong.',
          })
        }
      }

      void submitForm()
    },
    [router, formID, redirect, confirmationType],
  )

  return (
    <div className="container lg:max-w-[48rem]">
      {enableIntro && introContent && !hasSubmitted && (
        <RichText className="mb-8 lg:mb-12" data={introContent} enableGutter={false} />
      )}
      <div className="p-4 lg:p-6 border border-border rounded-[0.8rem]">
        <FormProvider {...formMethods}>
          {!isLoading && hasSubmitted && confirmationType === 'message' && (
            <RichText data={confirmationMessage} />
          )}
          {isLoading && !hasSubmitted && <p>Loading, please wait...</p>}
          {error && <div>{`${error.status || '500'}: ${error.message || ''}`}</div>}
          {!hasSubmitted && (
            <form id={formID} onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-4 last:mb-0">
                {formFromProps &&
                  formFromProps.fields &&
                  formFromProps.fields?.map((field, index) => {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    const Field: React.FC<any> = fields?.[field.blockType as keyof typeof fields]
                    if (Field) {
                      return (
                        <div className="mb-6 last:mb-0" key={index}>
                          <Field
                            form={formFromProps}
                            {...field}
                            {...formMethods}
                            control={control}
                            errors={errors}
                            register={register}
                          />
                        </div>
                      )
                    }
                    return null
                  })}
              </div>

              <Button form={formID} type="submit" variant="default">
                {submitButtonLabel}
              </Button>
            </form>
          )}
        </FormProvider>
      </div>
    </div>
  )
}

```


### src\blocks\Form\config.ts

```typescript
import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const FormBlock: Block = {
  slug: 'formBlock',
  interfaceName: 'FormBlock',
  fields: [
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      required: true,
    },
    {
      name: 'enableIntro',
      type: 'checkbox',
      label: 'Enable Intro Content',
    },
    {
      name: 'introContent',
      type: 'richText',
      admin: {
        condition: (_, { enableIntro }) => Boolean(enableIntro),
      },
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: 'Intro Content',
    },
  ],
  graphQL: {
    singularName: 'FormBlock',
  },
  labels: {
    plural: 'Form Blocks',
    singular: 'Form Block',
  },
}

```


### src\blocks\Form\Country\index.tsx

```tsx
import type { CountryField } from '@payloadcms/plugin-form-builder/types'
import type { Control, FieldErrorsImpl } from 'react-hook-form'

import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import React from 'react'
import { Controller } from 'react-hook-form'

import { Error } from '../Error'
import { Width } from '../Width'
import { countryOptions } from './options'

export const Country: React.FC<
  CountryField & {
    control: Control
    errors: Partial<FieldErrorsImpl>
  }
> = ({ name, control, errors, label, required, width }) => {
  return (
    <Width width={width}>
      <Label className="" htmlFor={name}>
        {label}

        {required && (
          <span className="required">
            * <span className="sr-only">(required)</span>
          </span>
        )}
      </Label>
      <Controller
        control={control}
        defaultValue=""
        name={name}
        render={({ field: { onChange, value } }) => {
          const controlledValue = countryOptions.find((t) => t.value === value)

          return (
            <Select onValueChange={(val) => onChange(val)} value={controlledValue?.value}>
              <SelectTrigger className="w-full" id={name}>
                <SelectValue placeholder={label} />
              </SelectTrigger>
              <SelectContent>
                {countryOptions.map(({ label, value }) => {
                  return (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          )
        }}
        rules={{ required }}
      />
      {errors[name] && <Error name={name} />}
    </Width>
  )
}

```


### src\blocks\Form\Country\options.ts

```typescript
export const countryOptions = [
  {
    label: 'Afghanistan',
    value: 'AF',
  },
  {
    label: 'Åland Islands',
    value: 'AX',
  },
  {
    label: 'Albania',
    value: 'AL',
  },
  {
    label: 'Algeria',
    value: 'DZ',
  },
  {
    label: 'American Samoa',
    value: 'AS',
  },
  {
    label: 'Andorra',
    value: 'AD',
  },
  {
    label: 'Angola',
    value: 'AO',
  },
  {
    label: 'Anguilla',
    value: 'AI',
  },
  {
    label: 'Antarctica',
    value: 'AQ',
  },
  {
    label: 'Antigua and Barbuda',
    value: 'AG',
  },
  {
    label: 'Argentina',
    value: 'AR',
  },
  {
    label: 'Armenia',
    value: 'AM',
  },
  {
    label: 'Aruba',
    value: 'AW',
  },
  {
    label: 'Australia',
    value: 'AU',
  },
  {
    label: 'Austria',
    value: 'AT',
  },
  {
    label: 'Azerbaijan',
    value: 'AZ',
  },
  {
    label: 'Bahamas',
    value: 'BS',
  },
  {
    label: 'Bahrain',
    value: 'BH',
  },
  {
    label: 'Bangladesh',
    value: 'BD',
  },
  {
    label: 'Barbados',
    value: 'BB',
  },
  {
    label: 'Belarus',
    value: 'BY',
  },
  {
    label: 'Belgium',
    value: 'BE',
  },
  {
    label: 'Belize',
    value: 'BZ',
  },
  {
    label: 'Benin',
    value: 'BJ',
  },
  {
    label: 'Bermuda',
    value: 'BM',
  },
  {
    label: 'Bhutan',
    value: 'BT',
  },
  {
    label: 'Bolivia',
    value: 'BO',
  },
  {
    label: 'Bosnia and Herzegovina',
    value: 'BA',
  },
  {
    label: 'Botswana',
    value: 'BW',
  },
  {
    label: 'Bouvet Island',
    value: 'BV',
  },
  {
    label: 'Brazil',
    value: 'BR',
  },
  {
    label: 'British Indian Ocean Territory',
    value: 'IO',
  },
  {
    label: 'Brunei Darussalam',
    value: 'BN',
  },
  {
    label: 'Bulgaria',
    value: 'BG',
  },
  {
    label: 'Burkina Faso',
    value: 'BF',
  },
  {
    label: 'Burundi',
    value: 'BI',
  },
  {
    label: 'Cambodia',
    value: 'KH',
  },
  {
    label: 'Cameroon',
    value: 'CM',
  },
  {
    label: 'Canada',
    value: 'CA',
  },
  {
    label: 'Cape Verde',
    value: 'CV',
  },
  {
    label: 'Cayman Islands',
    value: 'KY',
  },
  {
    label: 'Central African Republic',
    value: 'CF',
  },
  {
    label: 'Chad',
    value: 'TD',
  },
  {
    label: 'Chile',
    value: 'CL',
  },
  {
    label: 'China',
    value: 'CN',
  },
  {
    label: 'Christmas Island',
    value: 'CX',
  },
  {
    label: 'Cocos (Keeling) Islands',
    value: 'CC',
  },
  {
    label: 'Colombia',
    value: 'CO',
  },
  {
    label: 'Comoros',
    value: 'KM',
  },
  {
    label: 'Congo',
    value: 'CG',
  },
  {
    label: 'Congo, The Democratic Republic of the',
    value: 'CD',
  },
  {
    label: 'Cook Islands',
    value: 'CK',
  },
  {
    label: 'Costa Rica',
    value: 'CR',
  },
  {
    label: "Cote D'Ivoire",
    value: 'CI',
  },
  {
    label: 'Croatia',
    value: 'HR',
  },
  {
    label: 'Cuba',
    value: 'CU',
  },
  {
    label: 'Cyprus',
    value: 'CY',
  },
  {
    label: 'Czech Republic',
    value: 'CZ',
  },
  {
    label: 'Denmark',
    value: 'DK',
  },
  {
    label: 'Djibouti',
    value: 'DJ',
  },
  {
    label: 'Dominica',
    value: 'DM',
  },
  {
    label: 'Dominican Republic',
    value: 'DO',
  },
  {

... (省略 483 行) ...

  {
    label: 'Rwanda',
    value: 'RW',
  },
  {
    label: 'Saint Helena',
    value: 'SH',
  },
  {
    label: 'Saint Kitts and Nevis',
    value: 'KN',
  },
  {
    label: 'Saint Lucia',
    value: 'LC',
  },
  {
    label: 'Saint Pierre and Miquelon',
    value: 'PM',
  },
  {
    label: 'Saint Vincent and the Grenadines',
    value: 'VC',
  },
  {
    label: 'Samoa',
    value: 'WS',
  },
  {
    label: 'San Marino',
    value: 'SM',
  },
  {
    label: 'Sao Tome and Principe',
    value: 'ST',
  },
  {
    label: 'Saudi Arabia',
    value: 'SA',
  },
  {
    label: 'Senegal',
    value: 'SN',
  },
  {
    label: 'Serbia',
    value: 'RS',
  },
  {
    label: 'Seychelles',
    value: 'SC',
  },
  {
    label: 'Sierra Leone',
    value: 'SL',
  },
  {
    label: 'Singapore',
    value: 'SG',
  },
  {
    label: 'Slovakia',
    value: 'SK',
  },
  {
    label: 'Slovenia',
    value: 'SI',
  },
  {
    label: 'Solomon Islands',
    value: 'SB',
  },
  {
    label: 'Somalia',
    value: 'SO',
  },
  {
    label: 'South Africa',
    value: 'ZA',
  },
  {
    label: 'South Georgia and the South Sandwich Islands',
    value: 'GS',
  },
  {
    label: 'Spain',
    value: 'ES',
  },
  {
    label: 'Sri Lanka',
    value: 'LK',
  },
  {
    label: 'Sudan',
    value: 'SD',
  },
  {
    label: 'Suriname',
    value: 'SR',
  },
  {
    label: 'Svalbard and Jan Mayen',
    value: 'SJ',
  },
  {
    label: 'Swaziland',
    value: 'SZ',
  },
  {
    label: 'Sweden',
    value: 'SE',
  },
  {
    label: 'Switzerland',
    value: 'CH',
  },
  {
    label: 'Syrian Arab Republic',
    value: 'SY',
  },
  {
    label: 'Taiwan',
    value: 'TW',
  },
  {
    label: 'Tajikistan',
    value: 'TJ',
  },
  {
    label: 'Tanzania, United Republic of',
    value: 'TZ',
  },
  {
    label: 'Thailand',
    value: 'TH',
  },
  {
    label: 'Timor-Leste',
    value: 'TL',
  },
  {
    label: 'Togo',
    value: 'TG',
  },
  {
    label: 'Tokelau',
    value: 'TK',
  },
  {
    label: 'Tonga',
    value: 'TO',
  },
  {
    label: 'Trinidad and Tobago',
    value: 'TT',
  },
  {
    label: 'Tunisia',
    value: 'TN',
  },
  {
    label: 'Turkey',
    value: 'TR',
  },
  {
    label: 'Turkmenistan',
    value: 'TM',
  },
  {
    label: 'Turks and Caicos Islands',
    value: 'TC',
  },
  {
    label: 'Tuvalu',
    value: 'TV',
  },
  {
    label: 'Uganda',
    value: 'UG',
  },
  {
    label: 'Ukraine',
    value: 'UA',
  },
  {
    label: 'United Arab Emirates',
    value: 'AE',
  },
  {
    label: 'United Kingdom',
    value: 'GB',
  },
  {
    label: 'United States',
    value: 'US',
  },
  {
    label: 'United States Minor Outlying Islands',
    value: 'UM',
  },
  {
    label: 'Uruguay',
    value: 'UY',
  },
  {
    label: 'Uzbekistan',
    value: 'UZ',
  },
  {
    label: 'Vanuatu',
    value: 'VU',
  },
  {
    label: 'Venezuela',
    value: 'VE',
  },
  {
    label: 'Viet Nam',
    value: 'VN',
  },
  {
    label: 'Virgin Islands, British',
    value: 'VG',
  },
  {
    label: 'Virgin Islands, U.S.',
    value: 'VI',
  },
  {
    label: 'Wallis and Futuna',
    value: 'WF',
  },
  {
    label: 'Western Sahara',
    value: 'EH',
  },
  {
    label: 'Yemen',
    value: 'YE',
  },
  {
    label: 'Zambia',
    value: 'ZM',
  },
  {
    label: 'Zimbabwe',
    value: 'ZW',
  },
]

```


### src\blocks\Form\Email\index.tsx

```tsx
import type { EmailField } from '@payloadcms/plugin-form-builder/types'
import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'

import { Error } from '../Error'
import { Width } from '../Width'

export const Email: React.FC<
  EmailField & {
    errors: Partial<FieldErrorsImpl>
    register: UseFormRegister<FieldValues>
  }
> = ({ name, defaultValue, errors, label, register, required, width }) => {
  return (
    <Width width={width}>
      <Label htmlFor={name}>
        {label}

        {required && (
          <span className="required">
            * <span className="sr-only">(required)</span>
          </span>
        )}
      </Label>
      <Input
        defaultValue={defaultValue}
        id={name}
        type="text"
        {...register(name, { pattern: /^\S[^\s@]*@\S+$/, required })}
      />

      {errors[name] && <Error name={name} />}
    </Width>
  )
}

```


### src\blocks\Form\Error\index.tsx

```tsx
'use client'

import * as React from 'react'
import { useFormContext } from 'react-hook-form'

export const Error = ({ name }: { name: string }) => {
  const {
    formState: { errors },
  } = useFormContext()
  return (
    <div className="mt-2 text-red-500 text-sm">
      {(errors[name]?.message as string) || 'This field is required'}
    </div>
  )
}

```


### src\blocks\Form\fields.tsx

```tsx
import { Checkbox } from './Checkbox'
import { Country } from './Country'
import { Email } from './Email'
import { Message } from './Message'
import { Number } from './Number'
import { Select } from './Select'
import { State } from './State'
import { Text } from './Text'
import { Textarea } from './Textarea'

export const fields = {
  checkbox: Checkbox,
  country: Country,
  email: Email,
  message: Message,
  number: Number,
  select: Select,
  state: State,
  text: Text,
  textarea: Textarea,
}

```


### src\blocks\Form\Message\index.tsx

```tsx
import RichText from '@/components/RichText'
import React from 'react'

import { Width } from '../Width'
import { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

export const Message: React.FC<{ message: DefaultTypedEditorState }> = ({ message }) => {
  return (
    <Width className="my-12" width="100">
      {message && <RichText data={message} />}
    </Width>
  )
}

```


### src\blocks\Form\Number\index.tsx

```tsx
import type { TextField } from '@payloadcms/plugin-form-builder/types'
import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'

import { Error } from '../Error'
import { Width } from '../Width'
export const Number: React.FC<
  TextField & {
    errors: Partial<FieldErrorsImpl>
    register: UseFormRegister<FieldValues>
  }
> = ({ name, defaultValue, errors, label, register, required, width }) => {
  return (
    <Width width={width}>
      <Label htmlFor={name}>
        {label}

        {required && (
          <span className="required">
            * <span className="sr-only">(required)</span>
          </span>
        )}
      </Label>
      <Input
        defaultValue={defaultValue}
        id={name}
        type="number"
        {...register(name, { required })}
      />
      {errors[name] && <Error name={name} />}
    </Width>
  )
}

```


### src\blocks\Form\Select\index.tsx

```tsx
import type { SelectField } from '@payloadcms/plugin-form-builder/types'
import type { Control, FieldErrorsImpl } from 'react-hook-form'

import { Label } from '@/components/ui/label'
import {
  Select as SelectComponent,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import React from 'react'
import { Controller } from 'react-hook-form'

import { Error } from '../Error'
import { Width } from '../Width'

export const Select: React.FC<
  SelectField & {
    control: Control
    errors: Partial<FieldErrorsImpl>
  }
> = ({ name, control, errors, label, options, required, width, defaultValue }) => {
  return (
    <Width width={width}>
      <Label htmlFor={name}>
        {label}
        {required && (
          <span className="required">
            * <span className="sr-only">(required)</span>
          </span>
        )}
      </Label>
      <Controller
        control={control}
        defaultValue={defaultValue}
        name={name}
        render={({ field: { onChange, value } }) => {
          const controlledValue = options.find((t) => t.value === value)

          return (
            <SelectComponent onValueChange={(val) => onChange(val)} value={controlledValue?.value}>
              <SelectTrigger className="w-full" id={name}>
                <SelectValue placeholder={label} />
              </SelectTrigger>
              <SelectContent>
                {options.map(({ label, value }) => {
                  return (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </SelectComponent>
          )
        }}
        rules={{ required }}
      />
      {errors[name] && <Error name={name} />}
    </Width>
  )
}

```


### src\blocks\Form\State\index.tsx

```tsx
import type { StateField } from '@payloadcms/plugin-form-builder/types'
import type { Control, FieldErrorsImpl } from 'react-hook-form'

import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import React from 'react'
import { Controller } from 'react-hook-form'

import { Error } from '../Error'
import { Width } from '../Width'
import { stateOptions } from './options'

export const State: React.FC<
  StateField & {
    control: Control
    errors: Partial<FieldErrorsImpl>
  }
> = ({ name, control, errors, label, required, width }) => {
  return (
    <Width width={width}>
      <Label htmlFor={name}>
        {label}
        {required && (
          <span className="required">
            * <span className="sr-only">(required)</span>
          </span>
        )}
      </Label>
      <Controller
        control={control}
        defaultValue=""
        name={name}
        render={({ field: { onChange, value } }) => {
          const controlledValue = stateOptions.find((t) => t.value === value)

          return (
            <Select onValueChange={(val) => onChange(val)} value={controlledValue?.value}>
              <SelectTrigger className="w-full" id={name}>
                <SelectValue placeholder={label} />
              </SelectTrigger>
              <SelectContent>
                {stateOptions.map(({ label, value }) => {
                  return (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          )
        }}
        rules={{ required }}
      />
      {errors[name] && <Error name={name} />}
    </Width>
  )
}

```


### src\blocks\Form\State\options.ts

```typescript
export const stateOptions = [
  { label: 'Alabama', value: 'AL' },
  { label: 'Alaska', value: 'AK' },
  { label: 'Arizona', value: 'AZ' },
  { label: 'Arkansas', value: 'AR' },
  { label: 'California', value: 'CA' },
  { label: 'Colorado', value: 'CO' },
  { label: 'Connecticut', value: 'CT' },
  { label: 'Delaware', value: 'DE' },
  { label: 'Florida', value: 'FL' },
  { label: 'Georgia', value: 'GA' },
  { label: 'Hawaii', value: 'HI' },
  { label: 'Idaho', value: 'ID' },
  { label: 'Illinois', value: 'IL' },
  { label: 'Indiana', value: 'IN' },
  { label: 'Iowa', value: 'IA' },
  { label: 'Kansas', value: 'KS' },
  { label: 'Kentucky', value: 'KY' },
  { label: 'Louisiana', value: 'LA' },
  { label: 'Maine', value: 'ME' },
  { label: 'Maryland', value: 'MD' },
  { label: 'Massachusetts', value: 'MA' },
  { label: 'Michigan', value: 'MI' },
  { label: 'Minnesota', value: 'MN' },
  { label: 'Mississippi', value: 'MS' },
  { label: 'Missouri', value: 'MO' },
  { label: 'Montana', value: 'MT' },
  { label: 'Nebraska', value: 'NE' },
  { label: 'Nevada', value: 'NV' },
  { label: 'New Hampshire', value: 'NH' },
  { label: 'New Jersey', value: 'NJ' },
  { label: 'New Mexico', value: 'NM' },
  { label: 'New York', value: 'NY' },
  { label: 'North Carolina', value: 'NC' },
  { label: 'North Dakota', value: 'ND' },
  { label: 'Ohio', value: 'OH' },
  { label: 'Oklahoma', value: 'OK' },
  { label: 'Oregon', value: 'OR' },
  { label: 'Pennsylvania', value: 'PA' },
  { label: 'Rhode Island', value: 'RI' },
  { label: 'South Carolina', value: 'SC' },
  { label: 'South Dakota', value: 'SD' },
  { label: 'Tennessee', value: 'TN' },
  { label: 'Texas', value: 'TX' },
  { label: 'Utah', value: 'UT' },
  { label: 'Vermont', value: 'VT' },
  { label: 'Virginia', value: 'VA' },
  { label: 'Washington', value: 'WA' },
  { label: 'West Virginia', value: 'WV' },
  { label: 'Wisconsin', value: 'WI' },
  { label: 'Wyoming', value: 'WY' },
]

```


### src\blocks\Form\Text\index.tsx

```tsx
import type { TextField } from '@payloadcms/plugin-form-builder/types'
import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'

import { Error } from '../Error'
import { Width } from '../Width'

export const Text: React.FC<
  TextField & {
    errors: Partial<FieldErrorsImpl>
    register: UseFormRegister<FieldValues>
  }
> = ({ name, defaultValue, errors, label, register, required, width }) => {
  return (
    <Width width={width}>
      <Label htmlFor={name}>
        {label}

        {required && (
          <span className="required">
            * <span className="sr-only">(required)</span>
          </span>
        )}
      </Label>
      <Input defaultValue={defaultValue} id={name} type="text" {...register(name, { required })} />
      {errors[name] && <Error name={name} />}
    </Width>
  )
}

```


### src\blocks\Form\Textarea\index.tsx

```tsx
import type { TextField } from '@payloadcms/plugin-form-builder/types'
import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'

import { Label } from '@/components/ui/label'
import { Textarea as TextAreaComponent } from '@/components/ui/textarea'
import React from 'react'

import { Error } from '../Error'
import { Width } from '../Width'

export const Textarea: React.FC<
  TextField & {
    errors: Partial<FieldErrorsImpl>
    register: UseFormRegister<FieldValues>
    rows?: number
  }
> = ({ name, defaultValue, errors, label, register, required, rows = 3, width }) => {
  return (
    <Width width={width}>
      <Label htmlFor={name}>
        {label}

        {required && (
          <span className="required">
            * <span className="sr-only">(required)</span>
          </span>
        )}
      </Label>

      <TextAreaComponent
        defaultValue={defaultValue}
        id={name}
        rows={rows}
        {...register(name, { required: required })}
      />

      {errors[name] && <Error name={name} />}
    </Width>
  )
}

```


### src\blocks\Form\Width\index.tsx

```tsx
import * as React from 'react'

export const Width: React.FC<{
  children: React.ReactNode
  className?: string
  width?: number | string
}> = ({ children, className, width }) => {
  return (
    <div className={className} style={{ maxWidth: width ? `${width}%` : undefined }}>
      {children}
    </div>
  )
}

```


### src\blocks\HomeCTA\Component.tsx

```tsx
'use client'

import React, { useState } from 'react'
import { CheckCircle2, Mail, Calendar, ArrowRight, Loader2 } from 'lucide-react'

export type HomeCTABlockProps = {
  headline?: string | null
  subhead?: string | null
  email?: string | null
  calendlyUrl?: string | null
}

const SERVICES_OPTIONS = [
  'Website Design & Development',
  'Graphic & 3D Design',
  'Brand Strategy',
  'Digital Marketing',
  'SEO',
  'Web Hosting',
  'Web Maintenance & Care',
]

const BUDGET_OPTIONS = [
  'Under KSh 100K',
  'KSh 100K – 300K',
  'KSh 300K – 700K',
  'KSh 700K – 1.5M',
  'KSh 1.5M+',
]

export const HomeCTABlock: React.FC<HomeCTABlockProps> = ({
  headline = 'Build With Certainty.',
  subhead = "If you're scaling a startup, modernizing an enterprise platform, or building a brand that finally matches your ambition — let's talk.",
  email = 'hello@novyside.com',
  calendlyUrl = '/contact',
}) => {
  const [name, setName] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [budget, setBudget] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv],
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormError(null)

    try {
      // In production, this can submit to /api/audit-lead or an intake endpoint
      await new Promise((resolve) => setTimeout(resolve, 800))
      setIsSent(true)
    } catch {
      setFormError('Could not send your request. Please email us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="relative w-full py-20 md:py-32 bg-[#0A0A0A] text-white border-t border-[#1C1C1C]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Copy & Direct Channels */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E85400] mb-4 block">
              START A CONVERSATION
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.08]">
              {headline}
            </h2>
            <p className="text-base md:text-lg text-[#A8A8A8] leading-relaxed mb-10">
              {subhead}
            </p>

            {/* Direct Channels */}
            <div className="space-y-4 mb-10">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#1C1C1C] border border-[#2E2E2E] hover:border-[#E85400]/50 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-[#0A0A0A] text-[#E85400] group-hover:scale-110 transition-transform">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-[#A8A8A8]">Email our founders</div>
                  <div className="text-sm font-semibold text-white group-hover:text-[#E85400] transition-colors">
                    {email}
                  </div>
                </div>
              </a>

              <a
                href={calendlyUrl || '/contact'}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#1C1C1C] border border-[#2E2E2E] hover:border-[#E85400]/50 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-[#0A0A0A] text-[#E85400] group-hover:scale-110 transition-transform">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-[#A8A8A8]">Direct discovery call</div>
                  <div className="text-sm font-semibold text-white group-hover:text-[#E85400] transition-colors">
                    Book a Strategy Session →
                  </div>
                </div>
              </a>
            </div>

            {/* Trust Bullets */}
            <div className="space-y-3 pt-8 border-t border-[#2E2E2E]/60">
              <div className="flex items-center gap-3 text-sm text-[#A8A8A8]">
                <CheckCircle2 className="h-4 w-4 text-[#E85400] shrink-0" />
                <span>Founder-led execution on every project</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#A8A8A8]">
                <CheckCircle2 className="h-4 w-4 text-[#E85400] shrink-0" />
                <span>Boutique client load — no factory queue</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#A8A8A8]">
                <CheckCircle2 className="h-4 w-4 text-[#E85400] shrink-0" />
                <span>Built for African businesses scaling globally</span>
              </div>
            </div>
          </div>

          {/* Right Column: Intake Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#1C1C1C] border border-[#2E2E2E] p-8 md:p-10 shadow-2xl">
              {isSent ? (
                <div className="text-center py-16">
                  <div className="inline-flex p-4 rounded-full bg-[#E85400]/10 text-[#E85400] mb-6">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Project brief received.</h3>
                  <p className="text-sm text-[#A8A8A8] max-w-md mx-auto mb-8">
                    We review all inquiries directly. A partner will reach out within 24 hours to schedule discovery.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSent(false)
                      setName('')
                      setUserEmail('')
                      setMessage('')
                      setSelectedServices([])
                    }}
                    className="text-xs font-semibold text-[#E85400] uppercase tracking-wider hover:underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Tell us about your project</h3>
                    <p className="text-xs text-[#A8A8A8]">
                      Fill out the details below to start the conversation.
                    </p>
                  </div>

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cta-name" className="block text-xs font-medium text-[#A8A8A8] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="cta-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full rounded-lg bg-[#0A0A0A] border border-[#2E2E2E] px-4 py-3 text-sm text-white placeholder-[#A8A8A8]/40 focus:outline-none focus:border-[#E85400]"
                      />
                    </div>
                    <div>
                      <label htmlFor="cta-email" className="block text-xs font-medium text-[#A8A8A8] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="cta-email"
                        type="email"
                        required
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        placeholder="john@company.com"
                        className="w-full rounded-lg bg-[#0A0A0A] border border-[#2E2E2E] px-4 py-3 text-sm text-white placeholder-[#A8A8A8]/40 focus:outline-none focus:border-[#E85400]"
                      />
                    </div>
                  </div>

                  {/* Services Needed */}
                  <div>
                    <label className="block text-xs font-medium text-[#A8A8A8] mb-2">
                      Interested in... (Select all that apply)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES_OPTIONS.map((srv) => {
                        const active = selectedServices.includes(srv)
                        return (
                          <button
                            key={srv}
                            type="button"
                            onClick={() => toggleService(srv)}
                            className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                              active
                                ? 'bg-[#E85400] text-white border-[#E85400] font-medium'
                                : 'bg-[#0A0A0A] text-[#A8A8A8] border-[#2E2E2E] hover:border-[#A8A8A8]'
                            }`}
                          >
                            {srv}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Budget Tier */}
                  <div>
                    <label className="block text-xs font-medium text-[#A8A8A8] mb-2">
                      Estimated Investment Tier
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {BUDGET_OPTIONS.map((tier) => {
                        const active = budget === tier
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setBudget(tier)}
                            className={`text-xs p-2.5 rounded-lg border text-center transition-all ${
                              active
                                ? 'bg-[#C47015]/20 text-[#C47015] border-[#C47015] font-semibold'
                                : 'bg-[#0A0A0A] text-[#A8A8A8] border-[#2E2E2E] hover:border-[#A8A8A8]'
                            }`}
                          >
                            {tier}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="cta-msg" className="block text-xs font-medium text-[#A8A8A8] mb-1.5">
                      Tell us about your project *
                    </label>
                    <textarea
                      id="cta-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, current platform challenges, and expected timeline..."
                      className="w-full rounded-lg bg-[#0A0A0A] border border-[#2E2E2E] p-4 text-sm text-white placeholder-[#A8A8A8]/40 focus:outline-none focus:border-[#E85400]"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-red-500">{formError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#E85400] px-8 py-4 text-base font-bold text-white transition-all hover:bg-[#E85400]/90 disabled:opacity-60 shadow-lg shadow-[#E85400]/20"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Sending details...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <ArrowRight className="h-5 w-5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


```


### src\blocks\HomeCTA\config.ts

```typescript
import type { Block } from 'payload'

export const HomeCTA: Block = {
  slug: 'homeCTA',
  interfaceName: 'HomeCTABlock',
  labels: {
    singular: 'Home CTA & Contact Section',
    plural: 'Home CTA & Contact Sections',
  },
  fields: [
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
      label: 'Calendly / Booking URL',
    },
  ],
}


```


### src\blocks\MediaBlock\Component.tsx

```tsx
import type { StaticImageData } from 'next/image'

import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'

import type { MediaBlock as MediaBlockProps } from '@/payload-types'

import { Media } from '../../components/Media'

type Props = MediaBlockProps & {
  breakout?: boolean
  captionClassName?: string
  className?: string
  enableGutter?: boolean
  imgClassName?: string
  staticImage?: StaticImageData
  disableInnerContainer?: boolean
}

export const MediaBlock: React.FC<Props> = (props) => {
  const {
    captionClassName,
    className,
    enableGutter = true,
    imgClassName,
    media,
    staticImage,
    disableInnerContainer,
  } = props

  let caption
  if (media && typeof media === 'object') caption = media.caption

  return (
    <div
      className={cn(
        '',
        {
          container: enableGutter,
        },
        className,
      )}
    >
      {(media || staticImage) && (
        <Media
          imgClassName={cn('border border-border rounded-[0.8rem]', imgClassName)}
          resource={media}
          src={staticImage}
        />
      )}
      {caption && (
        <div
          className={cn(
            'mt-6',
            {
              container: !disableInnerContainer,
            },
            captionClassName,
          )}
        >
          <RichText data={caption} enableGutter={false} />
        </div>
      )}
    </div>
  )
}

```


### src\blocks\MediaBlock\config.ts

```typescript
import type { Block } from 'payload'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  interfaceName: 'MediaBlock',
  fields: [
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
  ],
}

```


### src\blocks\RelatedPosts\Component.tsx

```tsx
import clsx from 'clsx'
import React from 'react'
import RichText from '@/components/RichText'

import type { Post } from '@/payload-types'

import { Card } from '../../components/Card'
import { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

export type RelatedPostsProps = {
  className?: string
  docs?: Post[]
  introContent?: DefaultTypedEditorState
}

export const RelatedPosts: React.FC<RelatedPostsProps> = (props) => {
  const { className, docs, introContent } = props

  return (
    <div className={clsx('lg:container', className)}>
      {introContent && <RichText data={introContent} enableGutter={false} />}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-stretch">
        {docs?.map((doc, index) => {
          if (typeof doc === 'string') return null

          return <Card key={index} doc={doc} relationTo="posts" showCategories />
        })}
      </div>
    </div>
  )
}

```


### src\blocks\RenderBlocks.tsx

```tsx
import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { WhatWeDoBlock } from '@/blocks/WhatWeDo/Component'
import { ClientWorkBlock } from '@/blocks/ClientWork/Component'
import { WeAreNovysideBlock } from '@/blocks/WeAreNovyside/Component'
import { FAQBlock } from '@/blocks/FAQ/Component'
import { HomeCTABlock } from '@/blocks/HomeCTA/Component'

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  whatWeDo: WhatWeDoBlock,
  clientWork: ClientWorkBlock,
  weAreNovyside: WeAreNovysideBlock,
  faq: FAQBlock,
  homeCTA: HomeCTABlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div className="my-16" key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}

```


### src\blocks\WeAreNovyside\Component.tsx

```tsx
'use client'

import React from 'react'

export type PrincipleItem = {
  number?: string | null
  title: string
  description: string
}

export type WeAreNovysideBlockProps = {
  eyebrow?: string | null
  headline?: string | null
  subhead?: string | null
  principles?: PrincipleItem[] | null
}

const DEFAULT_PRINCIPLES: PrincipleItem[] = [
  {
    number: '001',
    title: 'Uncompromising Excellence',
    description:
      'We refuse aesthetic mediocrity and local benchmarks. Every project is built to the same standard we’d want for our own brand.',
  },
  {
    number: '002',
    title: 'Meticulous Craftsmanship',
    description:
      'Every pixel and every line of code is placed on purpose. Nothing ships “good enough.”',
  },
  {
    number: '003',
    title: 'Technical Resilience',
    description:
      'Crash-proof infrastructure engineered to hold under real traffic, real pressure, real growth.',
  },
  {
    number: '004',
    title: 'Boutique Partnership',
    description:
      'No account managers, no hand-offs. You work directly with the people building your platform.',
  },
]

export const WeAreNovysideBlock: React.FC<WeAreNovysideBlockProps> = ({
  eyebrow = 'WE ARE NOVYSIDE',
  headline = 'Built on four non-negotiable principles.',
  subhead = 'We believe ambitious African enterprises deserve digital platforms engineered to the same high benchmarks as global market leaders.',
  principles,
}) => {
  const activePrinciples =
    principles && principles.length > 0 ? principles : DEFAULT_PRINCIPLES

  return (
    <section className="relative w-full py-20 md:py-32 bg-[#0A0A0A] text-white border-t border-[#1C1C1C]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-[#E85400] mb-4">
            {eyebrow || 'WE ARE NOVYSIDE'}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
            {headline || 'Built on four non-negotiable principles.'}
          </h2>
          <p className="text-base md:text-xl text-[#A8A8A8] leading-relaxed">
            {subhead ||
              'We believe ambitious African enterprises deserve digital platforms engineered to the same high benchmarks as global market leaders.'}
          </p>
        </div>

        {/* 4 Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activePrinciples.map((item, idx) => {
            const num = item.number || `00${idx + 1}`

            return (
              <div
                key={item.title || idx}
                className="group relative flex flex-col justify-between rounded-xl bg-[#1C1C1C] border border-[#2E2E2E] p-7 md:p-8 transition-all duration-300 hover:border-[#E85400] hover:-translate-y-1 hover:shadow-xl hover:shadow-[#E85400]/5"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-xl md:text-2xl font-bold text-[#E85400] tracking-wider">
                      {num}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#2E2E2E] group-hover:bg-[#E85400] transition-colors" />
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-white mb-4 tracking-tight group-hover:text-[#E85400] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm md:text-base text-[#A8A8A8] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#2E2E2E]/40 flex justify-end">
                  <span className="text-xs font-mono text-[#A8A8A8]/60 group-hover:text-[#C47015] transition-colors">
                    NOVYSIDE // STANDARD
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


```


### src\blocks\WeAreNovyside\config.ts

```typescript
import type { Block } from 'payload'
import { backgroundColorField } from '@/fields/backgroundColor'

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
      fields: [
        {
          name: 'number',
          type: 'text',
          label: 'Number (e.g. 001)',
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


```


### src\blocks\WhatWeDo\Component.tsx

```tsx
'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getSectionTheme, BackgroundColor } from '@/utilities/sectionTheme'

export type ServiceItem = {
  title: string
  description?: string | null
  href?: string | null
}

export type PillarItem = {
  title: string
  tagline?: string | null
  intro?: string | null
  services?: ServiceItem[] | null
  cta?: {
    label?: string | null
    href?: string | null
  } | null
}

export type WhatWeDoBlockProps = {
  backgroundColor?: BackgroundColor | null
  eyebrow?: string | null
  headline?: string | null
  subhead?: string | null
  pillars?: PillarItem[] | null
  disableInnerContainer?: boolean
}

const DEFAULT_PILLARS: PillarItem[] = [
  {
    title: 'Design & Build',
    tagline: 'The look and the engine.',
    intro:
      'Strategy, visuals, and a website built to carry both. This is where a local-looking brand becomes a global one.',
    services: [
      {
        title: 'Website Design & Development',
        description: 'High-performance sites, engineered to convert.',
        href: '/services/website-design-development',
      },
      {
        title: 'Graphic & 3D Design',
        description: 'Striking visuals and motion, built to convert.',
        href: '/services/graphic-3d-design',
      },
      {
        title: 'Brand Strategy',
        description: 'The positioning and identity behind every asset.',
        href: '/services/brand-strategy',
      },
    ],
    cta: {
      label: 'Start a Project',
      href: '/contact',
    },
  },
  {
    title: 'Growth',
    tagline: 'Be found. Be chosen.',
    intro:
      'A strong brand that nobody sees earns nothing. These services put you in front of buyers, investors, and the AI search engines that now answer their questions.',
    services: [
      {
        title: 'Digital Marketing',
        description: 'Campaigns built on strategy, not guesswork.',
        href: '/services/digital-marketing',
      },
      {
        title: 'SEO',
        description: 'Built to rank with search and AI engines.',
        href: '/services/seo',
      },
    ],
    cta: {
      label: 'Grow Your Reach',
      href: '/contact',
    },
  },
  {
    title: 'Infrastructure',
    tagline: 'Stay online. Stay fast.',
    intro:
      'Launch day is the start. We host and maintain your platform so traffic spikes, updates, and security threats never become your problem.',
    services: [
      {
        title: 'Web Hosting',
        description: 'Fast, secure infrastructure that never goes down.',
        href: '/services/web-hosting',
      },
      {
        title: 'Web Maintenance & Care',
        description: 'Ongoing care that keeps your platform sharp.',
        href: '/services/web-maintenance-care',
      },
    ],
    cta: {
      label: 'Protect Your Platform',
      href: '/contact',
    },
  },
]

export const WhatWeDoBlock: React.FC<WhatWeDoBlockProps> = ({
  backgroundColor = 'black',
  eyebrow = 'WHAT WE DO',
  headline = 'One team. Seven disciplines. No hand-offs.',
  subhead = 'Design it, grow it, keep it running. Novyside handles your entire digital presence so nothing falls between agencies.',
  pillars,
}) => {
  const activePillars = pillars && pillars.length > 0 ? pillars : DEFAULT_PILLARS
  const theme = getSectionTheme(backgroundColor)

  return (
    <section className={`relative w-full py-16 md:py-24 ${theme.sectionBg} ${theme.textColor}`}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 md:mb-20">
          <p className={`text-xs md:text-sm font-semibold uppercase tracking-[0.25em] ${theme.accentColor} mb-4`}>
            {eyebrow || 'WHAT WE DO'}
          </p>
          <h2 className={`text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight ${theme.textColor} mb-6 leading-[1.1]`}>
            {headline || 'One team. Seven disciplines. No hand-offs.'}
          </h2>
          <p className={`text-base md:text-xl ${theme.subtextColor} leading-relaxed`}>
            {subhead ||
              'Design it, grow it, keep it running. Novyside handles your entire digital presence so nothing falls between agencies.'}
          </p>
        </div>

        {/* 3-Column Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {activePillars.map((pillar, idx) => {
            const indexStr = `0${idx + 1}`
            const ctaHref = pillar.cta?.href || '/contact'
            const ctaLabel = pillar.cta?.label || 'Learn More'

            return (
              <div
                key={pillar.title || idx}
                className={`group relative flex flex-col justify-between rounded-xl ${theme.cardBg} border ${theme.cardBorder} p-7 md:p-9 transition-all duration-300 hover:border-[#E85400]/60 hover:shadow-2xl hover:shadow-[#E85400]/5`}
              >
                {/* Top: Pillar Index & Title */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className={`text-xs font-mono tracking-widest ${theme.accentColor} font-semibold`}>
                      [{indexStr}]
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E85400]/80 group-hover:scale-150 transition-transform duration-300" />
                  </div>

                  <h3 className={`text-2xl md:text-3xl font-bold ${theme.textColor} mb-2 tracking-tight`}>
                    {pillar.title}
                  </h3>

                  {pillar.tagline && (
                    <p className={`text-sm font-medium ${theme.amberColor} mb-4 tracking-wide`}>
                      {pillar.tagline}
                    </p>
                  )}

                  {pillar.intro && (
                    <p className={`text-sm ${theme.subtextColor} leading-relaxed mb-8 border-b ${theme.cardBorder} pb-6`}>
                      {pillar.intro}
                    </p>
                  )}

                  {/* Services List */}
                  <div className="space-y-5 mb-8">
                    {pillar.services?.map((service, sIdx) => {
                      const serviceHref = service.href || '/services'
                      return (
                        <Link
                          key={service.title || sIdx}
                          href={serviceHref}
                          className={`group/item block rounded-lg p-3 -mx-3 transition-colors ${
                            theme.isLight ? 'hover:bg-black/[0.04]' : 'hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className={`text-base font-semibold ${theme.textColor} group-hover/item:text-[#E85400] transition-colors`}>
                              {service.title}
                            </span>
                            <ArrowUpRight className={`h-4 w-4 shrink-0 ${theme.subtextColor} opacity-60 group-hover/item:opacity-100 group-hover/item:text-[#E85400] group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all`} />
                          </div>
                          {service.description && (
                            <p className={`text-xs ${theme.subtextColor} mt-1 leading-normal`}>
                              {service.description}
                            </p>
                          )}
                        </Link>
                      )
                    })}
                  </div>
                </div>

                {/* Pillar Bottom CTA Link */}
                <div className={`pt-6 border-t ${theme.cardBorder}/60 mt-auto`}>
                  <Link
                    href={ctaHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#E85400] hover:text-[#E85400]/80 transition-colors group/link"
                  >
                    <span>{ctaLabel}</span>
                    <span className="transition-transform duration-200 group-hover/link:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


```


### src\blocks\WhatWeDo\config.ts

```typescript
import type { Block } from 'payload'
import { backgroundColorField } from '@/fields/backgroundColor'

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
              label: 'Link URL (e.g. /services/website-design-development)',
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
            },
          ],
        },
      ],
    },
  ],
}


```


### src\collections\AuditLeads.ts

```typescript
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

```


### src\collections\Categories.ts

```typescript
import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { slugField } from 'payload'

export const Categories: CollectionConfig = {
  slug: 'categories',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField({
      position: undefined,
    }),
  ],
}

```


### src\collections\Media.ts

```typescript
import type { CollectionConfig } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  slug: 'media',
  folders: true,
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      //required: true,
    },
    {
      name: 'caption',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
  ],
  upload: {
    // Upload to the public/media directory in Next.js making them publicly accessible even outside of Payload
    staticDir: path.resolve(dirname, '../../public/media'),
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    imageSizes: [
      {
        name: 'thumbnail',
        width: 300,
      },
      {
        name: 'square',
        width: 500,
        height: 500,
      },
      {
        name: 'small',
        width: 600,
      },
      {
        name: 'medium',
        width: 900,
      },
      {
        name: 'large',
        width: 1400,
      },
      {
        name: 'xlarge',
        width: 1920,
      },
      {
        name: 'og',
        width: 1200,
        height: 630,
        crop: 'center',
      },
    ],
  },
}

```


### src\collections\Pages\hooks\revalidatePage.ts

```typescript
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '../../../payload-types'

export const revalidatePage: CollectionAfterChangeHook<Page> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = doc.slug === 'home' ? '/' : `/${doc.slug}`

      payload.logger.info(`Revalidating page at path: ${path}`)

      revalidatePath(path)
      revalidateTag('pages-sitemap', 'max')
    }

    // If the page was previously published, we need to revalidate the old path
    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      const oldPath = previousDoc.slug === 'home' ? '/' : `/${previousDoc.slug}`

      payload.logger.info(`Revalidating old page at path: ${oldPath}`)

      revalidatePath(oldPath)
      revalidateTag('pages-sitemap', 'max')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    const path = doc?.slug === 'home' ? '/' : `/${doc?.slug}`
    revalidatePath(path)
    revalidateTag('pages-sitemap', 'max')
  }

  return doc
}

```


### src\collections\Pages\index.ts

```typescript
import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { WhatWeDo } from '../../blocks/WhatWeDo/config'
import { ClientWork } from '../../blocks/ClientWork/config'
import { WeAreNovyside } from '../../blocks/WeAreNovyside/config'
import { FAQ } from '../../blocks/FAQ/config'
import { HomeCTA } from '../../blocks/HomeCTA/config'
import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [
                CallToAction,
                Content,
                MediaBlock,
                Archive,
                FormBlock,
                WhatWeDo,
                ClientWork,
                WeAreNovyside,
                FAQ,
                HomeCTA,
              ],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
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
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}

```


### src\collections\Posts\hooks\populateAuthors.ts

```typescript
import type { CollectionAfterReadHook } from 'payload'
import { User } from 'src/payload-types'

// The `user` collection has access control locked so that users are not publicly accessible
// This means that we need to populate the authors manually here to protect user privacy
// GraphQL will not return mutated user data that differs from the underlying schema
// So we use an alternative `populatedAuthors` field to populate the user data, hidden from the admin UI
export const populateAuthors: CollectionAfterReadHook = async ({ doc, req, req: { payload } }) => {
  if (doc?.authors && doc?.authors?.length > 0) {
    const authorDocs: User[] = []

    for (const author of doc.authors) {
      try {
        const authorDoc = await payload.findByID({
          id: typeof author === 'object' ? author?.id : author,
          collection: 'users',
          depth: 0,
        })

        if (authorDoc) {
          authorDocs.push(authorDoc)
        }

        if (authorDocs.length > 0) {
          doc.populatedAuthors = authorDocs.map((authorDoc) => ({
            id: authorDoc.id,
            name: authorDoc.name,
          }))
        }
      } catch {
        // swallow error
      }
    }
  }

  return doc
}

```


### src\collections\Posts\hooks\revalidatePost.ts

```typescript
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Post } from '../../../payload-types'

export const revalidatePost: CollectionAfterChangeHook<Post> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = `/posts/${doc.slug}`

      payload.logger.info(`Revalidating post at path: ${path}`)

      revalidatePath(path)
      revalidateTag('posts-sitemap', 'max')
    }

    // If the post was previously published, we need to revalidate the old path
    if (previousDoc._status === 'published' && doc._status !== 'published') {
      const oldPath = `/posts/${previousDoc.slug}`

      payload.logger.info(`Revalidating old post at path: ${oldPath}`)

      revalidatePath(oldPath)
      revalidateTag('posts-sitemap', 'max')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Post> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    const path = `/posts/${doc?.slug}`

    revalidatePath(path)
    revalidateTag('posts-sitemap', 'max')
  }

  return doc
}

```


### src\collections\Posts\index.ts

```typescript
import type { CollectionConfig } from 'payload'

import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Banner } from '../../blocks/Banner/config'
import { Code } from '../../blocks/Code/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { populateAuthors } from './hooks/populateAuthors'
import { revalidateDelete, revalidatePost } from './hooks/revalidatePost'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField } from 'payload'

export const Posts: CollectionConfig<'posts'> = {
  slug: 'posts',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a post is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'posts'>
  defaultPopulate: {
    title: true,
    slug: true,
    categories: true,
    meta: {
      image: true,
      description: true,
    },
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'posts',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'posts',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'content',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                    BlocksFeature({ blocks: [Banner, Code, MediaBlock] }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                    HorizontalRuleFeature(),
                  ]
                },
              }),
              label: false,
              required: true,
            },
          ],
          label: 'Content',
        },
        {
          fields: [
            {
              name: 'relatedPosts',
              type: 'relationship',
              admin: {
                position: 'sidebar',
              },
              filterOptions: ({ id }) => {
                return {
                  id: {
                    not_in: [id],
                  },
                }
              },
              hasMany: true,
              relationTo: 'posts',
            },
            {
              name: 'categories',
              type: 'relationship',
              admin: {
                position: 'sidebar',
              },
              hasMany: true,
              relationTo: 'categories',
            },
          ],
          label: 'Meta',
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
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        position: 'sidebar',
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === 'published' && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
    {
      name: 'authors',
      type: 'relationship',
      admin: {
        position: 'sidebar',
      },
      hasMany: true,
      relationTo: 'users',
    },
    // This field is only used to populate the user data via the `populateAuthors` hook
    // This is because the `user` collection has access control locked to protect user privacy
    // GraphQL will also not return mutated user data that differs from the underlying schema
    {
      name: 'populatedAuthors',
      type: 'array',
      access: {
        update: () => false,
      },
      admin: {
        disabled: true,
        readOnly: true,
      },
      fields: [
        {
          name: 'id',
          type: 'text',
        },
        {
          name: 'name',
          type: 'text',
        },
      ],
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePost],
    afterRead: [populateAuthors],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}

```


### src\collections\Users\index.ts

```typescript
import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: authenticated,
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['name', 'email'],
    useAsTitle: 'name',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
  ],
  timestamps: true,
}

```


### src\components\AdminBar\index.tsx

```tsx
'use client'

import type { PayloadAdminBarProps, PayloadMeUser } from '@payloadcms/admin-bar'

import { cn } from '@/utilities/ui'
import { useSelectedLayoutSegments } from 'next/navigation'
import { PayloadAdminBar } from '@payloadcms/admin-bar'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

import './index.scss'

import { getClientSideURL } from '@/utilities/getURL'

const baseClass = 'admin-bar'

const collectionLabels = {
  pages: {
    plural: 'Pages',
    singular: 'Page',
  },
  posts: {
    plural: 'Posts',
    singular: 'Post',
  },
  projects: {
    plural: 'Projects',
    singular: 'Project',
  },
}

const Title: React.FC = () => <span>Dashboard</span>

export const AdminBar: React.FC<{
  adminBarProps?: PayloadAdminBarProps
}> = (props) => {
  const { adminBarProps } = props || {}
  const segments = useSelectedLayoutSegments()
  const [show, setShow] = useState(false)
  const collection = (
    collectionLabels[segments?.[1] as keyof typeof collectionLabels] ? segments[1] : 'pages'
  ) as keyof typeof collectionLabels
  const router = useRouter()

  const onAuthChange = React.useCallback((user: PayloadMeUser) => {
    setShow(Boolean(user?.id))
  }, [])

  return (
    <div
      className={cn(baseClass, 'py-2 bg-black text-white', {
        block: show,
        hidden: !show,
      })}
    >
      <div className="container">
        <PayloadAdminBar
          {...adminBarProps}
          className="py-2 text-white"
          classNames={{
            controls: 'font-medium text-white',
            logo: 'text-white',
            user: 'text-white',
          }}
          cmsURL={getClientSideURL()}
          collectionSlug={collection}
          collectionLabels={{
            plural: collectionLabels[collection]?.plural || 'Pages',
            singular: collectionLabels[collection]?.singular || 'Page',
          }}
          logo={<Title />}
          onAuthChange={onAuthChange}
          onPreviewExit={() => {
            fetch('/next/exit-preview').then(() => {
              router.push('/')
              router.refresh()
            })
          }}
          style={{
            backgroundColor: 'transparent',
            padding: 0,
            position: 'relative',
            zIndex: 'unset',
          }}
        />
      </div>
    </div>
  )
}

```


### src\components\BeforeDashboard\index.tsx

```tsx
import { Banner } from '@payloadcms/ui/elements/Banner'
import React from 'react'

import { SeedButton } from './SeedButton'
import './index.scss'

const baseClass = 'before-dashboard'

const BeforeDashboard: React.FC = () => {
  return (
    <div className={baseClass}>
      <Banner className={`${baseClass}__banner`} type="success">
        <h4>Welcome to your dashboard!</h4>
      </Banner>
      Here&apos;s what to do next:
      <ul className={`${baseClass}__instructions`}>
        <li>
          <SeedButton />
          {' with a few pages, posts, and projects to jump-start your new site, then '}
          <a href="/" target="_blank">
            visit your website
          </a>
          {' to see the results.'}
        </li>
        <li>
          {'Modify your '}
          <a
            href="https://payloadcms.com/docs/configuration/collections"
            rel="noopener noreferrer"
            target="_blank"
          >
            collections
          </a>
          {' and add more '}
          <a
            href="https://payloadcms.com/docs/fields/overview"
            rel="noopener noreferrer"
            target="_blank"
          >
            fields
          </a>
          {' as needed. If you are new to Payload, we also recommend you check out the '}
          <a
            href="https://payloadcms.com/docs/getting-started/what-is-payload"
            rel="noopener noreferrer"
            target="_blank"
          >
            Getting Started
          </a>
          {' docs.'}
        </li>
        <li>
          Commit and push your changes to the repository to trigger a redeployment of your project.
        </li>
      </ul>
      {'Pro Tip: This block is a '}
      <a
        href="https://payloadcms.com/docs/custom-components/overview"
        rel="noopener noreferrer"
        target="_blank"
      >
        custom component
      </a>
      , you can remove it at any time by updating your <strong>payload.config</strong>.
    </div>
  )
}

export default BeforeDashboard

```


### src\components\BeforeDashboard\SeedButton\index.tsx

```tsx
'use client'

import React, { Fragment, useCallback, useState } from 'react'
import { toast } from '@payloadcms/ui'

import './index.scss'

const SuccessMessage: React.FC = () => (
  <div>
    Database seeded! You can now{' '}
    <a target="_blank" href="/">
      visit your website
    </a>
  </div>
)

export const SeedButton: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [seeded, setSeeded] = useState(false)
  const [error, setError] = useState<null | string>(null)

  const handleClick = useCallback(
    async (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault()

      if (seeded) {
        toast.info('Database already seeded.')
        return
      }
      if (loading) {
        toast.info('Seeding already in progress.')
        return
      }
      if (error) {
        toast.error(`An error occurred, please refresh and try again.`)
        return
      }

      setLoading(true)

      try {
        toast.promise(
          new Promise((resolve, reject) => {
            try {
              fetch('/next/seed', { method: 'POST', credentials: 'include' })
                .then((res) => {
                  if (res.ok) {
                    resolve(true)
                    setSeeded(true)
                  } else {
                    reject('An error occurred while seeding.')
                  }
                })
                .catch((error) => {
                  reject(error)
                })
            } catch (error) {
              reject(error)
            }
          }),
          {
            loading: 'Seeding with data....',
            success: <SuccessMessage />,
            error: 'An error occurred while seeding.',
          },
        )
      } catch (err) {
        const error = err instanceof Error ? err.message : String(err)
        setError(error)
      }
    },
    [loading, seeded, error],
  )

  let message = ''
  if (loading) message = ' (seeding...)'
  if (seeded) message = ' (done!)'
  if (error) message = ` (error: ${error})`

  return (
    <Fragment>
      <button className="seedButton" onClick={handleClick}>
        Seed your database
      </button>
      {message}
    </Fragment>
  )
}

```


### src\components\BeforeLogin\index.tsx

```tsx
import React from 'react'

const BeforeLogin: React.FC = () => {
  return (
    <div>
      <p>
        <b>Welcome to your dashboard!</b>
        {' This is where site admins will log in to manage your website.'}
      </p>
    </div>
  )
}

export default BeforeLogin

```


### src\components\Card\index.tsx

```tsx
'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React, { Fragment } from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'

export type CardPostData = Pick<Post, 'slug' | 'categories' | 'meta' | 'title'>

export const Card: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: CardPostData
  relationTo?: 'posts'
  showCategories?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc, relationTo, showCategories, title: titleFromProps } = props

  const { slug, categories, meta, title } = doc || {}
  const { description, image: metaImage } = meta || {}

  const hasCategories = categories && Array.isArray(categories) && categories.length > 0
  const titleToUse = titleFromProps || title
  const sanitizedDescription = description?.replace(/\s/g, ' ') // replace non-breaking space with white space
  const href = `/${relationTo}/${slug}`

  return (
    <article
      className={cn(
        'border border-border rounded-lg overflow-hidden bg-card hover:cursor-pointer',
        className,
      )}
      ref={card.ref}
    >
      <div className="relative w-full ">
        {!metaImage && <div className="">No image</div>}
        {metaImage && typeof metaImage !== 'string' && <Media resource={metaImage} size="33vw" />}
      </div>
      <div className="p-4">
        {showCategories && hasCategories && (
          <div className="uppercase text-sm mb-4">
            {categories?.map((category, index) => {
              if (typeof category === 'object') {
                const { title: titleFromCategory } = category

                const categoryTitle = titleFromCategory || 'Untitled category'

                const isLast = index === categories.length - 1

                return (
                  <Fragment key={index}>
                    {categoryTitle}
                    {!isLast && <Fragment>, &nbsp;</Fragment>}
                  </Fragment>
                )
              }

              return null
            })}
          </div>
        )}
        {titleToUse && (
          <div className="prose">
            <h3>
              <Link className="not-prose" href={href} ref={link.ref}>
                {titleToUse}
              </Link>
            </h3>
          </div>
        )}
        {description && <div className="mt-2">{description && <p>{sanitizedDescription}</p>}</div>}
      </div>
    </article>
  )
}

```


### src\components\CollectionArchive\index.tsx

```tsx
import { cn } from '@/utilities/ui'
import React from 'react'

import { Card, CardPostData } from '@/components/Card'

export type Props = {
  posts: CardPostData[]
}

export const CollectionArchive: React.FC<Props> = (props) => {
  const { posts } = props

  return (
    <div className={cn('container')}>
      <div>
        <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-y-4 gap-x-4 lg:gap-y-8 lg:gap-x-8 xl:gap-x-8">
          {posts?.map((result, index) => {
            if (typeof result === 'object' && result !== null) {
              return (
                <div className="col-span-4" key={index}>
                  <Card className="h-full" doc={result} relationTo="posts" showCategories />
                </div>
              )
            }

            return null
          })}
        </div>
      </div>
    </div>
  )
}

```


### src\components\home-page-hero.tsx

```tsx
'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Check, Loader2, Lock, RotateCcw } from 'lucide-react'

type Scores = { speed: number; search: number; trust: number }
type AuditResult = { url: string; scores: Scores; fixes: string[] }
type Phase = 'idle' | 'running' | 'done' | 'error'

const STEPS = [
  'Checking speed on mobile',
  'Checking search visibility',
  'Checking trust and security signals',
]

const scoreColor = (n: number) =>
  n >= 90 ? 'text-green-500' : n >= 50 ? 'text-amber-500' : 'text-red-500'

function ScoreRing({ label, value }: { label: string; value: number }) {
  const r = 42
  const c = 2 * Math.PI * r
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" strokeWidth="8" className="stroke-muted/40" />
          <motion.circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            className={`${scoreColor(value)} stroke-current`}
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c - (c * value) / 100 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
        </svg>
        <span
          className={`absolute inset-0 flex items-center justify-center text-3xl font-bold ${scoreColor(value)}`}
        >
          {value}
        </span>
      </div>
      <span className="text-sm font-medium">{label}</span>
    </div>
  )
}

export const HomePageHero = () => {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('idle')
  const [url, setUrl] = useState('')
  const [step, setStep] = useState(0)
  const [result, setResult] = useState<AuditResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loadTime, setLoadTime] = useState<number | null>(null)

  const [unlocked, setUnlocked] = useState(false)
  const [lead, setLead] = useState({ name: '', email: '', whatsapp: '', company: '' })
  const [leadBusy, setLeadBusy] = useState(false)
  const [leadError, setLeadError] = useState<string | null>(null)

  // Real measurement of this page's load time. Shown only when the browser reports it.
  useEffect(() => {
    const measure = () => {
      const nav = performance.getEntriesByType('navigation')[0] as
        PerformanceNavigationTiming | undefined
      if (nav && nav.loadEventEnd > 0) setLoadTime(nav.loadEventEnd / 1000)
    }
    if (document.readyState === 'complete') {
      measure()
      return
    }
    const onLoad = () => setTimeout(measure, 0)
    window.addEventListener('load', onLoad, { once: true })
    return () => window.removeEventListener('load', onLoad)
  }, [])

  const fade = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  }

  async function runAudit(e: React.FormEvent) {
    e.preventDefault()
    setPhase('running')
    setStep(0)
    setError(null)
    setUnlocked(false)
    const timer = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 6000)
    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'The audit failed. Try again.')
      setResult(data as AuditResult)
      setPhase('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The audit failed. Try again.')
      setPhase('error')
    } finally {
      clearInterval(timer)
    }
  }

  async function submitLead(e: React.FormEvent) {
    e.preventDefault()
    if (!result) return
    setLeadBusy(true)
    setLeadError(null)
    try {
      const res = await fetch('/api/audit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...lead, url: result.url, scores: result.scores }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Could not send. Try again.')
      setUnlocked(true)
    } catch (err) {
      setLeadError(err instanceof Error ? err.message : 'Could not send. Try again.')
    } finally {
      setLeadBusy(false)
    }
  }

  function reset() {
    setPhase('idle')
    setResult(null)
    setError(null)
    setUnlocked(false)
  }

  const weak = result ? Math.min(...Object.values(result.scores)) < 70 : false

  return (
    <section className="relative w-full overflow-hidden px-4 py-10 md:py-28 text-center">
      {/* Subtle Grid Background */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.15)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]" />

      <div className="container relative z-10 mx-auto max-w-4xl">
        <motion.p
          initial="hidden"
          animate="visible"
          variants={fade}
          className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-accent"
        >
          Onward.
        </motion.p>

        <AnimatePresence mode="wait">
          {(phase === 'idle' || phase === 'error') && (
            <motion.div
              key="ask"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10 }}
              variants={{ visible: { transition: { staggerChildren: 0.12 } }, hidden: {} }}
            >
              <motion.h1
                variants={fade}
                className="mb-6 text-5xl font-bold tracking-tight md:text-7xl"
              >
                How does your website look to a <br className="hidden md:block" />
                <span className="text-accent">global investor?</span>
              </motion.h1>

              <motion.p
                variants={fade}
                className="mx-auto mb-10 max-w-2xl text-base text-primary md:text-xl"
              >
                Enter your address. In about 30 seconds you get a score for speed, search visibility
                and trust signals.
              </motion.p>

              <motion.form
                variants={fade}
                onSubmit={runAudit}
                className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="audit-url" className="sr-only">
                  Your website address
                </label>
                <input
                  id="audit-url"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="yourbusiness.co.ke"
                  className="h-12 flex-1 rounded-md border border-border bg-background px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="h-12 bg-accent px-8 text-base text-accent-foreground hover:bg-accent/90"
                >
                  Run my audit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.form>

              {error && (
                <p role="alert" className="mt-4 text-sm text-red-500">
                  {error}
                </p>
              )}

              <motion.p variants={fade} className="mt-4 text-sm text-muted-foreground">
                Free. See your score before you share any details.
              </motion.p>

              {loadTime !== null && (
                <motion.p
                  variants={fade}
                  className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm"
                >
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  This page loaded in {loadTime.toFixed(1)}s. Does yours?
                </motion.p>
              )}

              <motion.div variants={fade} className="mt-10 text-sm">
                <Link href="/portfolio" className="underline underline-offset-4 hover:text-accent">
                  Or see our work first
                </Link>
              </motion.div>
            </motion.div>
          )}

          {phase === 'running' && (
            <motion.div
              key="run"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-xl"
              aria-live="polite"
            >
              <h2 className="mb-8 text-3xl font-bold md:text-4xl">
                Auditing <span className="text-accent">{url}</span>
              </h2>
              <ul className="space-y-4 text-left">
                {STEPS.map((label, i) => (
                  <li key={label} className="flex items-center gap-3 text-lg">
                    {i < step ? (
                      <Check className="h-5 w-5 text-green-500" />
                    ) : i === step ? (
                      <Loader2 className="h-5 w-5 animate-spin text-accent" />
                    ) : (
                      <span className="h-5 w-5 rounded-full border border-border" />
                    )}
                    <span className={i > step ? 'text-muted-foreground' : ''}>{label}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {phase === 'done' && result && (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-3xl"
            >
              <h2 className="mb-2 text-3xl font-bold md:text-5xl">Your audit is ready.</h2>
              <p className="mb-10 text-muted-foreground">{result.url}</p>

              <div className="mb-12 grid grid-cols-3 gap-4">
                <ScoreRing label="Speed (mobile)" value={result.scores.speed} />
                <ScoreRing label="Search visibility" value={result.scores.search} />
                <ScoreRing label="Trust and security" value={result.scores.trust} />
              </div>

              <div className="rounded-xl border border-border p-6 text-left md:p-8">
                <h3 className="mb-4 text-lg font-semibold">Your top fixes</h3>
                <ol
                  className={`mb-6 list-decimal space-y-2 pl-5 ${
                    unlocked ? '' : 'select-none blur-sm'
                  }`}
                  aria-hidden={!unlocked}
                >
                  {result.fixes.length > 0 ? (
                    result.fixes.map((f) => <li key={f}>{f}</li>)
                  ) : (
                    <li>No major issues found. Your next gains are in design and brand.</li>
                  )}
                </ol>

                {!unlocked ? (
                  <form onSubmit={submitLead} className="space-y-3">
                    <p className="flex items-center gap-2 text-sm font-medium">
                      <Lock className="h-4 w-4 text-accent" />
                      Unlock your fixes and the full report
                    </p>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        required
                        aria-label="Full name"
                        placeholder="Full name"
                        value={lead.name}
                        onChange={(e) => setLead({ ...lead, name: e.target.value })}
                        className="h-11 rounded-md border border-border bg-background px-3 outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      />
                      <input
                        required
                        type="email"
                        aria-label="Email"
                        placeholder="Email"
                        value={lead.email}
                        onChange={(e) => setLead({ ...lead, email: e.target.value })}
                        className="h-11 rounded-md border border-border bg-background px-3 outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      />
                      <input
                        required
                        type="tel"
                        aria-label="WhatsApp number"
                        placeholder="WhatsApp number"
                        value={lead.whatsapp}
                        onChange={(e) => setLead({ ...lead, whatsapp: e.target.value })}
                        className="h-11 rounded-md border border-border bg-background px-3 outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      />
                    </div>
                    {/* Honeypot. Humans never see or fill this. */}
                    <input
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={lead.company}
                      onChange={(e) => setLead({ ...lead, company: e.target.value })}
                      className="absolute left-[-9999px] h-0 w-0 opacity-0"
                      name="company"
                    />
                    {leadError && (
                      <p role="alert" className="text-sm text-red-500">
                        {leadError}
                      </p>
                    )}
                    <Button
                      type="submit"
                      disabled={leadBusy}
                      className="h-11 bg-accent px-6 text-accent-foreground hover:bg-accent/90"
                    >
                      {leadBusy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                      Unlock my report
                    </Button>
                  </form>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Report request received. We will send the full breakdown to {lead.email}.
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 w-full bg-accent px-8 text-base text-accent-foreground hover:bg-accent/90 sm:w-auto"
                >
                  <Link href={`/contact?url=${encodeURIComponent(result.url)}`}>
                    {weak ? 'Fix this with Novyside' : 'Talk to us about the next level'}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  onClick={reset}
                  className="h-12 w-full sm:w-auto"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Audit another site
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

```


### src\components\Link\index.tsx

```tsx
import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/utilities/ui'
import Link from 'next/link'
import React from 'react'

import type { Page, Post } from '@/payload-types'

type CMSLinkType = {
  appearance?: 'inline' | ButtonProps['variant']
  children?: React.ReactNode
  className?: string
  label?: string | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages' | 'posts'
    value: Page | Post | string | number
  } | null
  size?: ButtonProps['size'] | null
  type?: 'custom' | 'reference' | null
  url?: string | null
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    type,
    appearance = 'inline',
    children,
    className,
    label,
    newTab,
    reference,
    size: sizeFromProps,
    url,
    onClick,
  } = props

  const href =
    type === 'reference' && typeof reference?.value === 'object' && reference.value.slug
      ? `${reference?.relationTo !== 'pages' ? `/${reference?.relationTo}` : ''}/${
          reference.value.slug
        }`
      : url

  if (!href) return null

  const size = appearance === 'link' ? 'clear' : sizeFromProps
  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  /* Ensure we don't break any styles set by richText */
  if (appearance === 'inline') {
    return (
      <Link className={cn(className)} href={href || url || ''} onClick={onClick} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    )
  }

  return (
    <Button asChild className={className} size={size} variant={appearance}>
      <Link className={cn(className)} href={href || url || ''} onClick={onClick} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    </Button>
  )
}

```


### src\components\LivePreviewListener\index.tsx

```tsx
'use client'
import { getClientSideURL } from '@/utilities/getURL'
import { RefreshRouteOnSave as PayloadLivePreview } from '@payloadcms/live-preview-react'
import { useRouter } from 'next/navigation'
import React from 'react'

export const LivePreviewListener: React.FC = () => {
  const router = useRouter()
  return <PayloadLivePreview refresh={router.refresh} serverURL={getClientSideURL()} />
}

```


### src\components\Logo\Logo.tsx

```tsx
import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  return (
    /* eslint-disable @next/next/no-img-element */
    <img
      alt="Payload Logo"
      width={193}
      height={34}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={clsx('max-w-[9.375rem] w-full h-[34px]', className)}
      src="/novysidelogo.png"
    />
  )
}

```


### src\components\Media\ImageMedia\index.tsx

```tsx
'use client'

import type { StaticImageData } from 'next/image'

import { cn } from '@/utilities/ui'
import NextImage from 'next/image'
import React from 'react'

import type { Props as MediaProps } from '../types'

import { cssVariables } from '@/cssVariables'
import { getMediaUrl } from '@/utilities/getMediaUrl'

const { breakpoints } = cssVariables

// A base64 encoded image to use as a placeholder while the image is loading
const placeholderBlur =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAABchJREFUWEdtlwtTG0kMhHtGM7N+AAdcDsjj///EBLzenbtuadbLJaZUTlHB+tRqSesETB3IABqQG1KbUFqDlQorBSmboqeEBcC1d8zrCixXYGZcgMsFmH8B+AngHdurAmXKOE8nHOoBrU6opcGswPi5KSP9CcBaQ9kACJH/ALAA1xm4zMD8AczvQCcAQeJVAZsy7nYApTSUzwCHUKACeUJi9TsFci7AHmDtuHYqQIC9AgQYKnSwNAig4NyOOwXq/xU47gDYggarjIpsRSEA3Fqw7AGkwgW4fgALAdiC2btKgNZwbgdMbEFpqFR2UyCR8xwAhf8bUHIGk1ckMyB5C1YkeWAdAPQBAeiD6wVYPoD1HUgXwFagZAGc6oSpTmilopoD5GzISQD3odcNIFca0BUQQM5YA2DpHV0AYURBDIAL0C+ugC0C4GedSsVUmwC8/4w8TPiwU6AClJ5RWL1PgQNkrABWdKB3YF3cBwRY5lsI4ApkKpCQi+FIgFJU/TDgDuAxAAwonJuKpGD1rkCXCR1ALyrAUSSEQAhwBdYZ6DPAgSUA2c1wKIZmRcHxMzMYR9DH8NlbkAwwApSAcABwBwTAbb6owAr0AFiZPILVEyCtMmK2jCkTwFDNUNj7nJETQx744gCUmgkZVGJUHyakEZE4W91jtGFA9KsD8Z3JFYDlhGYZLWcllwJMnplcPy+csFAgAAaIDOgeuAGoB96GLZg4kmtfMjnr6ig5oSoySsoy3ya/FMivXZWxwr0KIf9nACbfqcBEgmBSAtAlIT83R+70IWpyACamIjf5E1Iqb9ECVmnoI/FvAIRk8s2J0Y5IquQDgB+5wpScw5AUTC75VTmTs+72NUzoCvQIaAXv5Q8PDAZKLD+MxLv3RFE7KlsQChgBIlKiCv5ByaZv3gJZNm8AnVMhAN+EjrtTYQMICJpu6/0aiQnhClANlz+Bw0cIWa8ev0sBrtrhAyaXEnrfGfATQJiRKih5vKeOHNXXPFrgyamAADh0Q4F2/sESojomDS9o9k0b0H83xjB8qL+JNoTjN+enjpaBpingRh4e8MSugudM030A8FeqMI6PFIgNyPehkpZWGFEAARIQdH5LcAAqIACHkAJqg4OoBccHAuz76wr4BbzFOEa8iBuAZB8AtJHLP2VgMgJw/EIBowo7HxCAH3V6dAXEE/vZ5aZIA8BP8RKhm7Cp8BnAMnAQADdgQDA520AVIpScP+enHz0Gwp25h4i2dPg5FkDXrbsdJikQwXuWgaM5gEMk1AgH4DKKFjDf3bMD+FjEeIxLlRKYnBk2BbquvSDCAQ4gwZiMAAmH4gBTyRtEsYxi7gP6QSrc//39BrDNqG8rtYTmC4BV1SfMhOhaumFCT87zy4pPhQBZEK1kQVRjJBBi7AOlePgyAPYjwlvtagx9e/dnQraAyS894TIkkAIEYMKEc8k4EqJ68lZ5jjNqcQC2QteQOf7659umwBgPybNtK4dg9WvnMyFwXYGP7uEO1lwJgAnPNeMYMVXbIIYKFioI4PGFt+BWPVfmWJdjW2lTUnLGCswECAgaUy86iwA1464ajo0QhgMBFGyBoZahANsMpMfXr1JA1SN29m5lqgXj+UPV85uRA7yv/KYUO4Tk7Hc1AZwbIRzg0AyNj2UlAMwfSLSMnl7fdAbcxHuA27YaAMvaQ4GOjwX4RTUGAG8Ge14N963g1AynqUiFqRX9noasxT4b8entNRQYyamk/3tYcHsO7R3XJRRYOn4tw4iUnwBM5gDnySGOreAwAGo8F9IDHEcq8Pz2Kg/oXCpuIL6tOPD8LsDn0ABYQoGFRowlsAEUPPDrGAGowAbgKsgDMmE8mDy/vXQ9IAwI7u4wta+gAdAdgB64Ah9SgD4IgGKhwACoAjgNgFDhtxY8f33ZTMjqdTAiHMBPrn8ZWkEfzFdX4Oc1AHg3+ADbvN8PU8WdFKg4Tt6CQy2+D4YHaMT/JP4XzbAq98cPDIUAAAAASUVORK5CYII='

/**
 * ImageMedia
 *
 * This component passes a **relative** `src` (e.g. `/media/...`) to Next.js Image.
 * The `getMediaUrl` utility constructs the full URL by prepending the base URL from env vars
 * (NEXT_PUBLIC_SERVER_URL). Next.js then optimizes this using `remotePatterns` configured
 * in next.config.js — no custom `loader` needed.
 *
 * Flow:
 *   1. Resource URL from Payload: `/media/image-123.jpg`
 *   2. getMediaUrl() adds base URL: `https://yourdomain.com/media/image-123.jpg`
 *   3. Next.js Image optimizes via remotePatterns: `/_next/image?url=...&w=1200&q=75`
 *
 * If your storage/plugin returns **external CDN URLs** (e.g. `https://cdn.example.com/...`),
 * choose ONE of the following:
 *   A) Allow the remote host in next.config.js:
 *      images: { remotePatterns: [{ protocol: 'https', hostname: 'cdn.example.com' }] }
 *   B) Provide a **custom loader** for CDN-specific transforms:
 *      const imageLoader: ImageLoader = ({ src, width, quality }) =>
 *        `https://cdn.example.com${src}?w=${width}&q=${quality ?? 75}`
 *      <Image loader={imageLoader} src="/media/hero.jpg" width={1200} height={600} alt="" />
 *   C) Skip optimization:
 *      <Image unoptimized src="https://cdn.example.com/hero.jpg" width={1200} height={600} alt="" />
 *
 * TL;DR: Template uses relative URLs + getMediaUrl() to construct full URLs, then relies on
 * remotePatterns for optimization. Only add `loader` if using external CDNs with custom transforms.
 */

export const ImageMedia: React.FC<MediaProps> = (props) => {
  const {
    alt: altFromProps,
    fill,
    pictureClassName,
    imgClassName,
    priority,
    resource,
    size: sizeFromProps,
    src: srcFromProps,
    loading: loadingFromProps,
  } = props

  let width: number | undefined
  let height: number | undefined
  let alt = altFromProps
  let src: StaticImageData | string = srcFromProps || ''

  if (!src && resource && typeof resource === 'object') {
    const { alt: altFromResource, height: fullHeight, url, width: fullWidth } = resource

    width = fullWidth!
    height = fullHeight!
    alt = altFromResource || ''

    const cacheTag = resource.updatedAt

    src = getMediaUrl(url, cacheTag)
  }

  const loading = loadingFromProps || (!priority ? 'lazy' : undefined)

  // NOTE: this is used by the browser to determine which image to download at different screen sizes
  const sizes = sizeFromProps
    ? sizeFromProps
    : Object.entries(breakpoints)
        .map(([, value]) => `(max-width: ${value}px) ${value * 2}w`)
        .join(', ')

  return (
    <picture className={cn(pictureClassName)}>
      <NextImage
        alt={alt || ''}
        className={cn(imgClassName)}
        fill={fill}
        height={!fill ? height : undefined}
        placeholder="blur"
        blurDataURL={placeholderBlur}
        priority={priority}
        quality={100}
        loading={loading}
        sizes={sizes}
        src={src}
        width={!fill ? width : undefined}
      />
    </picture>
  )
}

```


### src\components\Media\index.tsx

```tsx
import React, { Fragment } from 'react'

import type { Props } from './types'

import { ImageMedia } from './ImageMedia'
import { VideoMedia } from './VideoMedia'

export const Media: React.FC<Props> = (props) => {
  const { className, htmlElement = 'div', resource } = props

  const isVideo = typeof resource === 'object' && resource?.mimeType?.includes('video')
  const Tag = htmlElement || Fragment

  return (
    <Tag
      {...(htmlElement !== null
        ? {
            className,
          }
        : {})}
    >
      {isVideo ? <VideoMedia {...props} /> : <ImageMedia {...props} />}
    </Tag>
  )
}

```


### src\components\Media\types.ts

```typescript
import type { StaticImageData } from 'next/image'
import type { ElementType, Ref } from 'react'

import type { Media as MediaType } from '@/payload-types'

export interface Props {
  alt?: string
  className?: string
  fill?: boolean // for NextImage only
  htmlElement?: ElementType | null
  pictureClassName?: string
  imgClassName?: string
  onClick?: () => void
  onLoad?: () => void
  loading?: 'lazy' | 'eager' // for NextImage only
  priority?: boolean // for NextImage only
  ref?: Ref<HTMLImageElement | HTMLVideoElement | null>
  resource?: MediaType | string | number | null // for Payload media
  size?: string // for NextImage only
  src?: StaticImageData // for static media
  videoClassName?: string
}

```


---

*此文档由 Context Packer 自动生成*
*项目路径: D:\Projects\my_company\novysidegroup*
*生成时间: The current date is: Sat 11/14/2026 
Enter the new date: (mm-dd-yy)*
