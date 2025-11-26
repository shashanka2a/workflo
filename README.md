# Workflo - Next.js 15 App

A production-ready Next.js 15 application with Tailwind CSS v3, SEO optimization, and modern UI components.

## Features

- ✅ Next.js 15 with App Router
- ✅ Tailwind CSS v3
- ✅ SEO meta tags (Open Graph, Twitter Cards, etc.)
- ✅ Lucide icon favicon
- ✅ Responsive design
- ✅ TypeScript support
- ✅ Google Fonts (Outfit & Space Mono)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
workflo/
├── app/
│   ├── layout.tsx      # Root layout with metadata and fonts
│   ├── page.tsx        # Home page
│   ├── globals.css     # Global styles with Tailwind
│   └── icon.tsx        # Favicon using Lucide icon
├── components/
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── Problems.tsx
│   ├── Agents.tsx
│   ├── HowItWorks.tsx
│   ├── Pricing.tsx
│   ├── CTA.tsx
│   └── Footer.tsx
├── tailwind.config.ts  # Tailwind configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Dependencies
```

## SEO Features

The app includes comprehensive SEO meta tags:
- Title and description
- Open Graph tags for social sharing
- Twitter Card tags
- Canonical URLs
- Robots meta tags
- Keywords

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  amber: {
    DEFAULT: "#F59E0B",
    dark: "#D97706",
  },
  // ...
}
```

### Fonts

Fonts are configured in `app/layout.tsx` using Next.js font optimization.

## License

© 2025 Workflo. All rights reserved.


