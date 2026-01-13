# Personal Portfolio - Daffaalfandy

A high-performance, dual-mode portfolio website showcasing projects and engineering excellence.

## 🎯 Project Overview

This portfolio features:
- **Dual Mode Display**: Toggle between "Rich" (Glassmorphism) and "Terminal" (Developer) aesthetics
- **Zero-Latency Navigation**: Instant project details via modals
- **Real-time Performance Metrics**: Live FPS and performance monitoring
- **GitOps Content Management**: All content managed via static configuration files

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS + CSS Variables
- **State**: Zustand 5.0.x
- **Animation**: Framer Motion 12.x
- **Deployment**: Vercel

## 📁 Project Structure

```
src/
├── app/                # Next.js App Router (Pages)
├── components/
│   ├── ui/             # Reusable UI Atoms (Button, Card)
│   ├── layout/         # Layout Components (Hero, Grid)
│   ├── features/       # Feature Components (Modal, Toggle)
│   └── motion/         # Framer Motion Wrappers
├── constants/          # Static Content (Projects, Social Links)
├── hooks/              # Custom React Hooks
├── lib/                # Utility Functions
├── store/              # Zustand State Management
└── types/              # TypeScript Type Definitions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📋 Development Guidelines

### Code Standards

- **Components**: Use named exports (`export const Button = ...`)
- **Styling**: Use CVA for variant-based components
- **State**: Use specific Zustand selectors to prevent re-renders
- **Naming**: PascalCase for components, camelCase for utilities

### Architecture Principles

1. **GitOps Content**: All content lives in `src/constants/`
2. **Type Safety**: Strict TypeScript with no `any` types
3. **Performance First**: Target <1.5s FCP, >95 Lighthouse score
4. **Accessibility**: WCAG 2.1 AA compliance

## 📚 Documentation

- [Architecture Decision Document](./docs/planning-artifacts/architecture.md)
- [Product Requirements](./docs/planning-artifacts/prd.md)
- [UX Design Specification](./docs/planning-artifacts/ux-design-specification.md)
- [Epic Breakdown](./docs/planning-artifacts/epics.md)

## 🎨 Design Modes

### Rich Mode
- Deep Graphite background (#0A0A0A)
- Glassmorphism effects
- Electric Blue/Purple accents
- Inter font family

### Terminal Mode
- Pure Black background (#000000)
- Green borders and text (#00FF00)
- Monospace font
- ASCII-inspired aesthetics

## 📊 Performance Targets

- First Contentful Paint (FCP): <1.5s
- Largest Contentful Paint (LCP): <2.5s
- Cumulative Layout Shift (CLS): <0.1
- Lighthouse Performance Score: >95

## 📝 License

Private Project - All Rights Reserved

## 👤 Author

**Daffaalfandy**
- GitHub: [Your GitHub Profile]
- LinkedIn: [Your LinkedIn Profile]
