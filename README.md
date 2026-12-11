# create-projex Website

This is the official website for [create-projex](https://github.com/create-projex/create-projex) - a blazing-fast CLI tool to scaffold modern web projects.

## 🌐 Live Site

Visit the website at: [create-projex.com](https://create-projex.com)

## 🚀 Built With

- **Next.js (App Router)** - Statically generated pages for SEO
- **React 19** - Latest React with modern features
- **TypeScript** - Type safety and better DX
- **Tailwind CSS 3** - Utility classes driven by CSS-variable design tokens
- **lucide-react** - SVG icons

## ✨ Features

- **Modern Design** - Clean, professional, and responsive
- **Light/Dark Theme** - Follows the OS setting, with a saved manual toggle
- **Interactive Elements** - Copy buttons, template dropdown, and smooth scrolling
- **Comprehensive Documentation** - Complete CLI reference and guides
- **Template Showcase** - Detailed information about all available templates
- **Mobile-Friendly** - Fully responsive design
- **Performance Optimized** - Fast loading and smooth animations

## 🏃‍♂️ Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Serve the production build
npm run start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, theme script, metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Design tokens (light/dark) and component classes
│   ├── templates/          # /templates index and /templates/[slug] pages
│   └── sitemap.ts, robots.ts, manifest.ts
├── components/
│   ├── Nav.tsx             # Sticky nav with template dropdown and mobile menu
│   ├── ThemeToggle.tsx     # Light/dark toggle
│   ├── Hero.tsx            # Landing section with CTA
│   ├── Features.tsx        # Feature highlights
│   ├── Templates.tsx       # Template grid
│   ├── GettingStarted.tsx  # Step-by-step guide (+ ExampleTabs.tsx)
│   ├── Documentation.tsx   # CLI reference
│   ├── Footer.tsx          # Footer with links
│   ├── CopyButton.tsx, JsonLd.tsx, ui.tsx
├── data/                   # Template, SEO and CLI docs content
└── lib/site.ts             # Site-wide constants
```

## 🎨 Design System

Colors are RGB-triplet CSS variables in `src/app/globals.css` (so Tailwind can apply opacity), with a light and a dark set. `tailwind.config.ts` maps them to utilities such as `bg-surface`, `text-text-secondary` and `bg-primary`.

- **Palette**: Teal primary, switched by `data-theme` or the OS preference
- **Typography**: Bricolage Grotesque (headings), Figtree (body), JetBrains Mono (code), self-hosted via `next/font`
- **Components**: `card`, `btn-primary`, `btn-outline`, `chip` and `terminal` classes
- **Accessibility**: Skip link, visible focus rings, reduced-motion support

## 📱 Responsive Design

The website is fully responsive with breakpoints:

- **Mobile**: `<768px`
- **Tablet**: `768px - 1023px`
- **Desktop**: `>=1024px`

## 🔧 Development

### Prerequisites

- Node.js >=18.17.0
- npm >=8.0.0

### Local Development

1. Clone the repository
2. Navigate to the website directory: `cd create-projex-website`
3. Install dependencies: `npm install`
4. Start the dev server: `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000)

### Building

```bash
# Type check
npm run lint

# Build for production
npm run build

# The build output will be in the `dist/` directory
```

## 🚀 Deployment

The website can be deployed to any static hosting service:

- **Vercel** (Recommended)
- **Netlify**
- **Cloudflare Pages**
- **GitHub Pages**

## 📄 License

This project is licensed under the MIT License - see the main project's [LICENSE](https://github.com/create-projex/create-projex/blob/master/LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please see the main project's [CONTRIBUTING.md](https://github.com/create-projex/create-projex/blob/master/CONTRIBUTING.md) for guidelines.

---

Built with ❤️ for the developer community by [Dhruv Chheda](https://github.com/chhedadhruv)
