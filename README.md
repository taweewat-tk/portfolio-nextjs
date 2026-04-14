# Portfolio - Taweewat Kornpetch

A professional portfolio website built with Next.js 16 and MUI (Material UI), designed for HR/Recruiters with a clean, modern, and professional aesthetic.

## Tech Stack

- **Next.js 16** (App Router)
- **MUI v6** (Material UI)
- **TypeScript**
- **Emotion** (CSS-in-JS for MUI)

## Getting Started

### Prerequisites

- Node.js 20.9+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Project Structure (DDD)

- `src/app/` - Next.js App Router
- `src/modules/portfolio/` - Portfolio domain (Hero, About, Experience, Projects, Contact)
- `src/shared/` - Shared components (Header, Footer, Providers)
- `src/theme/` - MUI theme configuration
- `src/mocks/` - Static data (experience, projects)
- `public/` - Static assets

## Customization

1. **Contact info**: Update `src/shared/constants/contact.ts` and links in Hero/Contact components
2. **Resume**: Add your `resume.pdf` to the `public/` folder
3. **Profile image**: Add `profile.jpg` to `public/assets/images/`
4. **Experience/Projects**: Edit `src/mocks/experience.ts` and `src/mocks/projects.ts`

## Features

- Light/Dark mode toggle
- Responsive design (mobile, tablet, desktop)
- Smooth scroll navigation
- Back to top button
- Scroll reveal animations
- SEO metadata
- Professional design for HR/Recruiters
