import type { ComponentType } from 'react'
import {
  CodeBracketIcon,
  GlobeAltIcon,
  DocumentTextIcon,
  ServerIcon,
  PuzzlePieceIcon,
  ComputerDesktopIcon,
  BuildingStorefrontIcon,
} from '@heroicons/react/24/outline'

export interface Faq {
  question: string
  answer: string
}

export interface Template {
  /** Template ID passed to the CLI via --template */
  id: string
  /** URL slug for /templates/[slug] */
  slug: string
  name: string
  description: string
  icon: ComponentType<{ className?: string }>
  color: string
  tags: string[]
  features: string[]
  popular?: boolean
  isNew?: boolean
  seo: {
    /** <title> (the site name is appended by the layout template) */
    title: string
    metaDescription: string
    h1: string
    keyword: string
    intro: string
    useCases: string[]
    faq: Faq[]
  }
}

export const templates: Template[] = [
  {
    id: 'portfolio-react',
    slug: 'portfolio-website-generator',
    name: 'Portfolio Website',
    description:
      'Professional portfolio with projects, skills, and contact sections. Built with React 18 and TypeScript.',
    icon: CodeBracketIcon,
    color: 'from-primary-500 to-primary-600',
    tags: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS'],
    features: [
      'Dark/Light mode toggle',
      'Responsive design',
      'Optional blog section',
      'Scroll animations',
      'Google Analytics integration',
    ],
    popular: true,
    seo: {
      title: 'Portfolio Website Generator: React + TypeScript Template',
      metaDescription:
        'Generate a portfolio website in one command. A React 18, TypeScript and Tailwind CSS portfolio with dark mode, scroll animations and an optional blog, ready to deploy.',
      h1: 'Portfolio Website Generator',
      keyword: 'portfolio website generator',
      intro:
        'Generate a complete developer or designer portfolio from your terminal. The portfolio-react template gives you projects, skills and contact sections built with React 18, TypeScript, Vite and Tailwind CSS. Answer a few prompts (or pass flags) and the CLI fills in your name, title and social links.',
      useCases: [
        'A personal portfolio to show projects, skills and contact details',
        'A freelancer site with an optional blog for writing and case studies',
        'A quick résumé site you can deploy to Vercel, Netlify or Cloudflare',
      ],
      faq: [
        {
          question: 'How do I generate a portfolio website?',
          answer:
            'Run `npm create projex@latest -- --template portfolio-react`. The CLI asks for your name, title and links, then scaffolds the project and installs dependencies.',
        },
        {
          question: 'What does the portfolio template include?',
          answer:
            'Projects, skills and contact sections, a dark/light mode toggle, scroll animations, an optional blog section and optional Google Analytics.',
        },
        {
          question: 'Is the portfolio generator free?',
          answer:
            'Yes. create-projex is free and open source under the MIT license, and the generated code is yours to modify and deploy anywhere.',
        },
      ],
    },
  },
  {
    id: 'landing-page',
    slug: 'landing-page-generator',
    name: 'Landing Page',
    description:
      'Marketing landing page with hero, features, pricing, and CTA sections. Fully customisable branding.',
    icon: GlobeAltIcon,
    color: 'from-secondary-500 to-secondary-600',
    tags: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS'],
    features: [
      'Customisable brand colours',
      'Newsletter signup integration',
      'Smooth scroll animations',
      'Fully responsive design',
      'Performance optimised',
    ],
    seo: {
      title: 'Landing Page Generator: React + TypeScript Template',
      metaDescription:
        'Generate a marketing landing page in one command. Hero, features, pricing and CTA sections with customisable brand colours, newsletter signup and a fast React + TypeScript build.',
      h1: 'Landing Page Generator',
      keyword: 'landing page generator',
      intro:
        'Scaffold a marketing landing page with a hero, features, pricing and call-to-action sections. The landing-page template uses React 18, TypeScript, Vite and Tailwind CSS, with brand colours you can customise and an optional newsletter signup.',
      useCases: [
        'A launch page for a product, SaaS or side project',
        'A waitlist or newsletter signup page',
        'A fast, responsive marketing site you fully own and can edit as code',
      ],
      faq: [
        {
          question: 'How do I generate a landing page?',
          answer:
            'Run `npm create projex@latest -- --template landing-page`. Add `--yes` to accept defaults, or answer the prompts to set your brand details.',
        },
        {
          question: 'Can I customise the branding?',
          answer:
            'Yes. The template supports customisable brand colours, and because the output is plain React and Tailwind CSS you can edit anything.',
        },
        {
          question: 'Does it support newsletter signups?',
          answer:
            'The template includes newsletter signup integration, which you can enable with the `--newsletter` option.',
        },
      ],
    },
  },
  {
    id: 'personal-blog',
    slug: 'blog-site-maker',
    name: 'Personal Blog',
    description:
      'Fast static blog with MDX support, built with Astro for optimal performance and SEO.',
    icon: DocumentTextIcon,
    color: 'from-purple-500 to-purple-600',
    tags: ['Astro', 'MDX', 'Tailwind CSS', 'TypeScript'],
    features: [
      'MDX for rich content',
      'Tag system and RSS feed',
      'Dark mode support',
      'Comments (Giscus / Disqus)',
      'SEO optimised',
    ],
    seo: {
      title: 'Blog Site Maker: Astro + MDX Blog Template',
      metaDescription:
        'Create a fast static blog in one command. An Astro, MDX and Tailwind CSS blog with tags, RSS, dark mode, comments and SEO built in.',
      h1: 'Blog Site Maker',
      keyword: 'blog site maker',
      intro:
        'Start a fast static blog without wiring anything by hand. The personal-blog template is built with Astro, MDX, TypeScript and Tailwind CSS, and ships with a tag system, an RSS feed, dark mode and optional comments.',
      useCases: [
        'A personal or developer blog written in MDX',
        'A technical writing site with tags and an RSS feed',
        'A static site that loads quickly and is easy for search engines to crawl',
      ],
      faq: [
        {
          question: 'How do I create a blog site?',
          answer:
            'Run `npm create projex@latest -- --template personal-blog`. The CLI scaffolds an Astro project with MDX content support.',
        },
        {
          question: 'Why Astro for a blog?',
          answer:
            'Astro builds static HTML and sends very little JavaScript by default, which keeps pages fast and easy to index.',
        },
        {
          question: 'Does it support comments and RSS?',
          answer:
            'Yes. The template includes an RSS feed and a tag system, and supports comments through Giscus or Disqus.',
        },
      ],
    },
  },
  {
    id: 'nextjs-saas',
    slug: 'nextjs-saas-starter',
    name: 'Next.js SaaS Starter',
    description:
      'Full-stack SaaS boilerplate with authentication, database, and a protected dashboard out of the box.',
    icon: BuildingStorefrontIcon,
    color: 'from-sky-500 to-sky-600',
    tags: ['Next.js 15', 'Prisma', 'Auth.js', 'Tailwind CSS'],
    features: [
      'GitHub / Google OAuth',
      'Prisma ORM (SQLite or PostgreSQL)',
      'Protected dashboard route',
      'Auth.js v5 session management',
      'Middleware-based route protection',
    ],
    isNew: true,
    seo: {
      title: 'Next.js SaaS Starter: Auth, Prisma & Dashboard Boilerplate',
      metaDescription:
        'Scaffold a Next.js SaaS starter in one command. GitHub and Google OAuth with Auth.js, Prisma with SQLite or PostgreSQL, and a protected dashboard.',
      h1: 'Next.js SaaS Starter',
      keyword: 'nextjs saas starter',
      intro:
        'Skip the boilerplate for your next SaaS. The nextjs-saas template sets up Next.js 15, Auth.js v5 for GitHub and Google sign-in, Prisma with SQLite or PostgreSQL, and a protected dashboard route guarded by middleware.',
      useCases: [
        'An MVP that needs sign-in and a database from day one',
        'An internal tool behind authentication',
        'A starting point for a full-stack Next.js product',
      ],
      faq: [
        {
          question: 'How do I start a Next.js SaaS project?',
          answer:
            'Run `npm create projex@latest -- --template nextjs-saas`. You can choose the database and auth provider with `--database` and `--auth`.',
        },
        {
          question: 'Which databases are supported?',
          answer: 'Prisma is configured for SQLite or PostgreSQL.',
        },
        {
          question: 'How are dashboard routes protected?',
          answer:
            'Auth.js v5 handles sessions, and middleware-based route protection guards the dashboard.',
        },
      ],
    },
  },
  {
    id: 'api-express',
    slug: 'express-api-starter',
    name: 'Express REST API',
    description:
      'Production-ready REST API starter with Zod validation, error handling, and Vitest tests wired up.',
    icon: ServerIcon,
    color: 'from-emerald-500 to-emerald-600',
    tags: ['Express 5', 'TypeScript', 'Zod', 'Vitest'],
    features: [
      'Helmet + CORS security defaults',
      'Zod request validation middleware',
      'Typed API response helpers',
      'Health-check route with tests',
      'ESM + strict TypeScript',
    ],
    isNew: true,
    seo: {
      title: 'Express REST API Starter: TypeScript, Zod & Vitest',
      metaDescription:
        'Scaffold a production-ready Express 5 REST API in one command. Strict TypeScript, Zod validation, Helmet and CORS defaults, and Vitest tests included.',
      h1: 'Express REST API Starter',
      keyword: 'express api starter',
      intro:
        'Start a REST API with sensible defaults already in place. The api-express template uses Express 5 and strict TypeScript, with Zod request validation, Helmet and CORS security defaults, typed response helpers and a tested health-check route.',
      useCases: [
        'A backend for a web or mobile app',
        'A small microservice with validated inputs',
        'A typed API starter with tests from the first commit',
      ],
      faq: [
        {
          question: 'How do I scaffold an Express API?',
          answer:
            'Run `npm create projex@latest -- --template api-express`. Use `--apiName` to set the API name.',
        },
        {
          question: 'Does it include validation and tests?',
          answer:
            'Yes. Zod validation middleware and Vitest tests, including a health-check route test, are set up for you.',
        },
        {
          question: 'Is it TypeScript?',
          answer: 'Yes. The template uses ESM and strict TypeScript.',
        },
      ],
    },
  },
  {
    id: 'chrome-extension',
    slug: 'chrome-extension-boilerplate',
    name: 'Chrome Extension',
    description:
      'Manifest V3 Chrome extension with a React popup, options page, background service worker, and content script.',
    icon: PuzzlePieceIcon,
    color: 'from-amber-500 to-amber-600',
    tags: ['MV3', 'React 18', 'TypeScript', 'Vite'],
    features: [
      'Popup + options page (React)',
      'Background service worker',
      'Content script with IPC',
      'Vite multi-entry build',
      'Chrome types included',
    ],
    isNew: true,
    seo: {
      title: 'Chrome Extension Boilerplate: Manifest V3, React & Vite',
      metaDescription:
        'Scaffold a Manifest V3 Chrome extension in one command. React popup and options page, background service worker, content script and a Vite build.',
      h1: 'Chrome Extension Boilerplate',
      keyword: 'chrome extension boilerplate',
      intro:
        'Build a Manifest V3 Chrome extension without hand-assembling the pieces. The chrome-extension template includes a React popup and options page, a background service worker, a content script with messaging, a Vite multi-entry build and Chrome type definitions.',
      useCases: [
        'A browser extension with a popup UI',
        'A content script that modifies pages you visit',
        'A settings page backed by an options screen',
      ],
      faq: [
        {
          question: 'How do I create a Chrome extension?',
          answer:
            'Run `npm create projex@latest -- --template chrome-extension`. Use `--extensionName` to set the display name.',
        },
        {
          question: 'Does it use Manifest V3?',
          answer:
            'Yes. The template targets Manifest V3 with a background service worker.',
        },
        {
          question: 'What is the UI built with?',
          answer: 'The popup and options page are React 18 with TypeScript, bundled by Vite.',
        },
      ],
    },
  },
  {
    id: 'electron-app',
    slug: 'electron-app-starter',
    name: 'Electron Desktop App',
    description:
      'Cross-platform desktop app with Electron 32, React renderer, IPC communication, and electron-builder packaging.',
    icon: ComputerDesktopIcon,
    color: 'from-rose-500 to-rose-600',
    tags: ['Electron 32', 'React 18', 'TypeScript', 'electron-vite'],
    features: [
      'Main + preload + renderer split',
      'Context-isolated IPC bridge',
      'electron-vite hot reload',
      'electron-builder packaging',
      'Mac / Windows / Linux targets',
    ],
    isNew: true,
    seo: {
      title: 'Electron App Starter: React, TypeScript & electron-vite',
      metaDescription:
        'Scaffold a cross-platform Electron desktop app in one command. React renderer, context-isolated IPC, electron-vite hot reload and electron-builder packaging.',
      h1: 'Electron App Starter',
      keyword: 'electron app starter',
      intro:
        'Start a desktop app with a clean main, preload and renderer split. The electron-app template uses Electron 32, a React renderer, a context-isolated IPC bridge, electron-vite for hot reload and electron-builder for packaging on Mac, Windows and Linux.',
      useCases: [
        'A cross-platform desktop utility',
        'A web app you want to ship as a desktop app',
        'A secure IPC setup from the start',
      ],
      faq: [
        {
          question: 'How do I create an Electron app?',
          answer:
            'Run `npm create projex@latest -- --template electron-app`. Use `--platform` to choose build targets.',
        },
        {
          question: 'Which platforms can I build for?',
          answer: 'Mac, Windows and Linux, packaged with electron-builder.',
        },
        {
          question: 'Is IPC secure by default?',
          answer:
            'The template uses a context-isolated preload bridge for communication between the renderer and main process.',
        },
      ],
    },
  },
]

export function getTemplateBySlug(slug: string): Template | undefined {
  return templates.find((t) => t.slug === slug)
}

export function installCommand(template: Template): string {
  return `npm create projex@latest -- --template ${template.id}`
}
