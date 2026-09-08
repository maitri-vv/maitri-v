# Maitri Vaghasiya — Portfolio

A high-performance, responsive, and aesthetically premium personal portfolio built with React, Vite, Tailwind CSS, and TypeScript. Inspired by minimalist retro terminal grids and modern typographic grids.

## Tech Stack

- **Core & Routing:** [React 18](https://react.dev/) & [React Router v6](https://reactrouter.com/)
- **Build Tool:** [Vite 6](https://vite.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with custom premium fonts (`Amiamie` & `Instrument Serif`)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) for fluid page transitions, interactive hover events, and layout entries
- **Analytics:** [@vercel/analytics](https://vercel.com/docs/analytics) for real-time web traffic insights
- **Icons:** [@iconify/react](https://iconify.design/) (official brand SVG assets) & [lucide-react](https://lucide.dev/)

## Features

- **Typographic & CRT Grid Design:** Sleek retro layout system using dashed alignment columns, custom serif layouts, scanline overlays, and grayscale images.
- **Switchable Profile Avatar:** Rotate through different custom profile images by clicking the avatar frame directly or the quick rotate trigger icon.
- **Search Command Palette (`⌘K` / `Ctrl+K`):** Dynamic keyboard-accessible command menu with shortcuts to jump directly to page sections, external socials, or toggle themes.
- **Interactive GitHub Contributions Matrix:** Asynchronous heatmap fetching live contribution levels directly from the GitHub API using a custom React hook, displayed in a responsive 7-row calendar grid.
- **Fading Quotes Rotator:** An interactive inspiration panel in the footer cycling through selected quotes with custom fading transitions.
- **Pixel Cat Cursor Follower:** Interactive classic `oneko.js` pixel cat that follows the user's cursor across the screen, complete with automatic cleanup and nested route loading support.
- **Konami Code Easter Egg:** Listening for classic trigger keys ("maitri", "vaghasiya", or the classic Konami sequence) to activate interactive falling confetti achievements.
- **Writing / Blog Integration:** Centered grid writing section displaying technical essays and system architecture reviews synced directly to Medium/Hashnode.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Project Structure

```
src/
├── components/   # Shared UI building blocks (Nav, Footer, Layout, icons, etc.)
├── sections/     # Page sections rendered on the main route (Hero, About, Projects, ...)
├── pages/        # Standalone routed pages (e.g. WritingPage)
├── context/      # React context providers
├── hooks/        # Custom hooks
└── config/       # Central site content/config (src/config/site.ts)
```

## Customization

To customize the content of the portfolio (titles, biography details, social URLs, projects, or technical blog posts), edit the central configuration file:

- `src/config/site.ts`
