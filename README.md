https://lamborghini-sian-scrollytelling.vercel.app/

🚘 Lamborghini Sian Scrollytelling Showcase
A Next.js 14+ single‑page luxury car experience featuring a scroll‑controlled image sequence (video‑like) with HUD‑style overlays. Inspired by Awwwards‑winning scrollytelling sites, built for premium Italian futurism.

✨ Features
- Scroll‑synced canvas sequence (300 frames, Retina‑ready)
- HUD overlay transitions (Hero → Design → Engine → Hybrid Tech)
- Glassmorphism Navbar with Orbitron/Rajdhani fonts
- Tailwind v4 theme with Lamborghini‑inspired colors
- Framer Motion animations for smooth entry/exit
- Sticky 700vh container ensures sequence completes before natural scroll resumes

🛠 Tech Stack
- Framework: Next.js 14+ (App Router, TypeScript)
- Styling: Tailwind CSS v4 (@theme variables)
- Animation: Framer Motion (useScroll)
- Core Logic: HTML5 Canvas + MotionValue sync

📂 Project Structure
app/
  layout.tsx        # Fonts (Orbitron, Rajdhani)
  globals.css       # Tailwind theme + global styles
  page.tsx          # Orchestrator (scroll container, sections)

components/
  Navbar.tsx        # Glassmorphism nav
  SianScrollCanvas.tsx   # Canvas renderer (300 frames)
  SianExperience.tsx     # HUD overlay (scroll phases)

data/
  carData.ts        # Text content (Hero, Design, Engine, Hybrid)



🚀 Getting Started
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build


Place your image sequence in:
public/images/sian-sequence/1.jpg → 300.jpg



🎨 Theme Colors
- lamborghini-black: #0d0d0d
- lamborghini-green: #00FF7F
- electric-yellow: #FFFF33
- carbon-gray: #2a2a2a

📜 License
MIT — free to use, modify, and adapt.

Would you like me to make a dual‑README that covers both Pagani Zonda R and Lamborghini Sian in one repo (like a “Luxury Car Scrollytelling Collection”), or keep them as separate project READMEs?








This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
