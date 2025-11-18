---
description: Repository Information Overview
alwaysApply: true
---

# Portfolio Website Information

## Summary
A modern portfolio website built with Next.js 16 and React 19, showcasing a developer's projects, skills, and contact information. Features include dark mode, responsive design, animations, and SEO optimization.

## Structure
- **src/app**: Main application pages using Next.js App Router
- **src/components**: Reusable UI components organized by category
- **src/lib**: Utility functions and context providers
- **src/public**: Static assets and images
- **src/types**: TypeScript type definitions

## Language & Runtime
**Language**: TypeScript
**Version**: TypeScript 5.x
**Framework**: Next.js 16.0.0, React 19.2.0
**Build System**: Next.js built-in
**Package Manager**: npm

## Dependencies
**Main Dependencies**:
- next (16.0.0): React framework
- react (19.2.0): UI library
- react-dom (19.2.0): DOM renderer for React
- framer-motion (^12.23.24): Animation library
- lucide-react (^0.548.0): Icon library
- embla-carousel-react (^8.6.0): Carousel component
- react-intersection-observer (^9.16.0): Lazy loading
- zod (^4.1.12): Schema validation
- axios (^1.12.2): HTTP client

**Development Dependencies**:
- tailwindcss (^4): Utility-first CSS framework
- typescript (^5): Type checking
- eslint (^9): Code linting
- @types/react (^19): React type definitions
- @types/node (^20): Node.js type definitions

## Build & Installation
```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Linting
npm run lint
```

## Features
- **Dark Mode**: Theme toggle with system preference detection
- **Responsive Design**: Mobile-first approach with tailored layouts
- **Animations**: Smooth transitions and effects using Framer Motion
- **SEO Optimization**: Metadata, OpenGraph, and Twitter card support
- **Project Showcase**: Filterable project gallery with categories
- **Contact Form**: Validated form with error handling
- **Performance Optimized**: Image optimization, code splitting

## Pages
- **/** (Home): Hero section, featured projects, skills, statistics
- **/projects**: Full project gallery with filtering
- **/about**: Personal bio and detailed information
- **/contact**: Contact form and information
- **/splash**: Animated intro page

## Deployment
The portfolio is configured for deployment on:
- **Vercel** (Recommended): Zero-configuration deployment
- **Netlify**: Alternative with similar features
- **Railway**: User-friendly platform with generous free tier
- **Self-Hosted VPS**: Full control option with Node.js 18+

## Performance Targets
- Lighthouse Score: 90+
- Core Web Vitals: Passing
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1