# Baby Shower Invitation — "Blush Garden Heaven" (light, premium)

React 18 + TypeScript + Vite + Tailwind 3 + Framer Motion + GSAP ScrollTrigger + lucide-react.

## Run
```
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Add your images
All image paths are defined in one file: `src/data/assets.ts`.
1. Delete the old dark images from `public/assets/`.
2. Put the new images in `public/assets/v2/` using the names in `ASSETS.md`.
3. Add `lullaby.mp3` and `og-image.jpg` to the same folder.

The site looks cute even with no images (built-in bunting, balloons, clouds, teddy), and every image
you add replaces its fallback automatically.

## Edit content
Everything (names, date, venue, programme, family, WhatsApp number, English + Marathi) lives in
`src/data/invite.ts`. The Marathi/English toggle is the language icon (top-right). `?lang=mr` opens Marathi.

## Sections
Cover (gift box + teddy + balloons) -> Hero (couple illustration) -> Meet the Parents (mom, dad, baby loading bar)
-> Family blessings -> Scratch-the-heart date reveal + alphabet-block countdown -> Programme timeline + venue
-> Blessing on WhatsApp (bunny) -> Thank-you (sleeping baby).

## Deploy (Vercel)
Push to GitHub, import the repo in Vercel (framework: Vite). `vercel.json` already has SPA rewrites and asset caching.

## Notes
- Animations use transform and opacity. The only exceptions are one-off SVG line draws (preloader ring, hero ring, signature).
- Particles run on one canvas and stop when idle, hidden, or off-screen. Reduced-motion users get simple fades.
- The scratch canvas uses `touch-action: none` so scratching works on phones.
