# Rain Bank Pakistan — Website

**Every Drop Counts. Every Action Matters.**
A single-page website for Rain Bank Pakistan, an initiative of Ideas Lab.

Built with Vite + React (JavaScript), Tailwind CSS v4, Motion (Framer Motion) and lucide-react icons.
Light theme only.

---

## 1. Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install        # first time only
npm run dev        # start the site at http://localhost:5173 (auto-reloads as you edit)
npm run build      # make the production version in /dist
npm run preview    # view that production version at http://localhost:4173
npm run lint       # check the code for mistakes
```

---

## 2. Edit the content

**All text lives in one file: `src/data/content.js`.**
Change the words there, save, and the site updates. You do not need to touch any other file to edit content.

| What you want to change | Where in `content.js` |
|---|---|
| Name, tagline, core message, "non-drinking" note | `site` |
| Navbar links | `nav` |
| Hero headline, subline, buttons | `hero` |
| About text and the 6 water uses | `about` |
| Vision and the 6 mission points | `vision`, `mission` |
| "How It Works" steps | `howItWorks.steps` |
| IIUI Kitchen Garden story and photos | `practicalWork` |
| Campaign cards | `campaigns.items` |
| Impact numbers and achievements | `impact` |
| Videos and gallery photos | `media` |
| Future goals timeline | `futureGoals.steps` |
| Mentor and team | `ideasLab` |
| Contact details, social links, form | `contact` |

Icons are names from [lucide.dev/icons](https://lucide.dev/icons). If you use a new icon name, add it to
`src/components/ui/Icon.jsx` too (one import + one entry).

---

## 3. Replace the placeholders

Every missing piece of information is marked **`[ADD: ...]`**.
Search `content.js` for `[ADD` to find them all. Also check `index.html` (share image, domain) and `public/robots.txt`.

### Hide a section until it is ready
At the top of `content.js`:

```js
export const sections = {
  campaigns: true,   // set to false to hide the section and its navbar link
  impact: true,
  media: true,
}
```

### Photos (Kitchen Garden, campaigns, gallery, team)
The site currently uses **representative stock photos** (see *Image credits* below). The Practical Work captions
say "(representative image)". Replace them with real IIUI photos when you have them:

1. Put the image file in `src/assets/images/`, e.g. `src/assets/images/iiui-garden.jpg`.
2. At the top of `content.js`, import it and use it:
   ```js
   import imgIiuiGarden from '../assets/images/iiui-garden.jpg'
   // ...
   { src: imgIiuiGarden, alt: "Vegetables growing in the IIUI Kitchen Garden", caption: "After" }
   ```
3. Always write a real `alt` description; it is read aloud to blind visitors.
4. Remove "(representative image)" from captions once the photos are real.

Tips: use `.jpg` or `.webp`, about 1200px wide, under ~300 KB each. Photos load lazily (only when scrolled near).
Team photos are shown in a circle, so a square crop works best. Without a photo, the person's initials are shown
(stock faces are deliberately **not** used for real team members).

### Demo mode (presentation)
`contact.demo: true` in `content.js` means:
- email, phone and address are **dummy values** and shown as plain text (not clickable);
- social icons are shown but are not links;
- submitting the form shows a "Thank you! This is a demo…" message (nothing is sent).

Before going live: put in the real details, add social `href`s, set `formEndpoint`, and set `demo: false`.

### Impact numbers
Set `value` to a number to turn on the count-up animation:
```js
{ label: "Campaigns held", value: 12, suffix: "+", icon: "Megaphone" }
```
While `value` is `null`, the card shows the placeholder text instead (no fake numbers).

### Videos
Set `youtubeId` to the part after `v=` in a YouTube link.
`https://www.youtube.com/watch?v=abc123XYZ` → `youtubeId: "abc123XYZ"`.
Videos only load from YouTube after the visitor presses play.

### Social links
Set `href` on each item in `contact.socials`. Links without an `href` are shown greyed out on the contact
section and are left out of the footer.

### Contact form (important before launch)
The form **does not send anything** until you connect it. Until then it tells visitors honestly that it is
not connected yet. It never shows a fake "sent" message.

Free option, [Formspree](https://formspree.io):
1. Create a free account and a new form; copy its URL (looks like `https://formspree.io/f/abcdwxyz`).
2. In `content.js`, set `contact.formEndpoint: "https://formspree.io/f/abcdwxyz"`.
3. Send a test message from the live site and confirm it arrives in your inbox.

Also fill in `contact.email`, `contact.phone` and `contact.address`. Email and phone become tappable links.

### Share preview and domain (after deploying)
In `index.html`, fill in and uncomment `og:url` and `og:image` (a 1200×630 image in `/public`),
and in `public/robots.txt` uncomment the `Sitemap` line.

---

## 4. Deploy

The site is static: `npm run build` produces a `dist/` folder that any static host can serve.

### Vercel
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output `dist`). Click **Deploy**.

### Netlify
1. Push this folder to a GitHub repository.
2. Go to [netlify.com](https://netlify.com) → **Add new site → Import an existing project** → pick the repository.
3. Build command: `npm run build` · Publish directory: `dist`. Click **Deploy**.

Or drag-and-drop: run `npm run build` and drop the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

Every push to the repository redeploys the site automatically on both hosts.

---

## 5. Project structure

```
src/
  data/content.js      ← ALL text, team, placeholders (edit this)
  styles/index.css     ← colors, fonts, sizes (design tokens) + base styles
  App.jsx              ← section order
  components/          ← one file per section (Hero, About, HowItWorks, Team, Contact, ...)
  components/ui/       ← shared pieces (Button, Reveal, WaveDivider, RainDrops, WaterFill, Lightbox, ...)
public/                ← favicon, robots.txt, your images
```

### Design tokens
Colors are defined once in `src/styles/index.css` (`@theme`) and used as Tailwind classes such as
`bg-primary`, `text-primary-dark`, `bg-leaf-soft`. Two extra shades were added for readable text:
`primary-strong` (#0B6E9F) and `eco-strong` (#1F7A52), because the brand blue and green are too light
for small text on white (WCAG AA).

### Image credits
Photos from [Pexels](https://www.pexels.com) (free to use under the Pexels license, no attribution required),
stored in `src/assets/images/`:

| File | Pexels photo |
|---|---|
| garden-before.jpg | https://www.pexels.com/photo/7728874/ |
| garden-after.jpg | https://www.pexels.com/photo/12738271/ |
| rain-gutter.jpg | https://www.pexels.com/photo/13307118/ |
| watering-can.jpg | https://www.pexels.com/photo/9716727/ |
| watering-crops.jpg | https://www.pexels.com/photo/4750274/ |
| campaign-classroom.jpg | https://www.pexels.com/photo/8617956/ |
| campaign-planting.jpg | https://www.pexels.com/photo/5029929/ |
| leaves-raindrops.jpg | https://www.pexels.com/photo/3601517/ |
| garden-rainy-day.jpg | https://www.pexels.com/photo/16480740/ |
| rain-pond.jpg | https://www.pexels.com/photo/13713041/ |
| hands-plant.jpg | https://www.pexels.com/photo/8543136/ |

### Accessibility and motion
- Keyboard: skip link, visible focus rings, arrow keys in "How It Works" and the photo viewer, Esc closes menus.
- Reduced motion: if a visitor's device asks for less motion, the rain, flowing water and slide-in effects are turned off.
- Harvested rainwater is described as **non-drinking use** throughout, as required.
