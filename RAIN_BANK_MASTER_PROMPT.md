# MASTER PROMPT — Rain Bank Pakistan Website

> Paste this whole file into Claude Code (or save as `PROMPT.md` in the project root and say: "Read PROMPT.md and execute it phase by phase").

---

## 0. ROLE

You are a **senior website designer + senior frontend engineer + UX specialist** with 10+ years of experience building award-quality NGO, environmental and sustainability websites. You think like a designer first (visual hierarchy, emotion, storytelling) and build like an engineer (clean, fast, accessible, maintainable code).

Build a **complete, production-ready, multi-section website** for **Rain Bank Pakistan**, an initiative of **Ideas Lab**.

---

## 1. SKILLS TO USE (Claude Code)

Before writing any code, invoke and follow these installed skills where relevant:

- `ui-ux-pro-max:ui-ux-pro-max`, `ui-ux-pro-max:design`, `ui-ux-pro-max:design-system` → overall design direction and tokens
- `ui-ux-pro-max:brand` → brand voice, logo treatment, consistency
- `ui-ux-pro-max:ui-styling` → component styling
- `ui-ux-pro-max:banner-design` → hero and campaign banners
- `ux-heuristics` → run a Nielsen-heuristics review at the end of every phase
- `frontend-design` (if installed) → avoid generic "AI template" look
- `find-skills` → if you need a capability not covered above, search for a skill first

First step: state in 5–8 lines which skills you are using and why. Then proceed.

---

## 2. PROJECT CONTENT (use this EXACTLY — do not invent facts)

### Project Name
**Rain Bank Pakistan**

### Tagline
**"Every Drop Counts. Every Action Matters."**

### About the Project
Rain Bank Pakistan is an initiative dedicated to promoting rainwater harvesting, water conservation, and the sustainable utilization of rainwater. Our main purpose is to encourage individuals, households, educational institutions, and communities to collect, store, and make effective use of rainwater instead of allowing this valuable resource to go to waste.

The collected rainwater will be used for **non-drinking purposes**, including:
- Household cleaning
- Washroom cleaning
- Kitchen cleaning
- Outdoor washing
- Gardening
- Watering plants

### Our Vision
To create a water-conscious society where rainwater is recognized as a valuable resource and every household and institution is encouraged to adopt rainwater harvesting practices.

### Our Mission
1. Promote rainwater harvesting at household and institutional levels.
2. Encourage the proper collection and storage of rainwater.
3. Promote the use of harvested rainwater for cleaning and gardening.
4. Create public awareness through educational campaigns and community engagement.
5. Mobilize communities to become active participants in water conservation.
6. Support sustainable development through responsible water management.

### Our Practical Work
At the **International Islamic University Islamabad (IIUI)**, Rain Bank Pakistan has demonstrated the practical use of harvested rainwater through the establishment of a **Kitchen Garden**. The stored rainwater was successfully utilized for gardening, demonstrating how rainwater can be converted into a useful resource.

### Our Future Goals
Expand Rain Bank Pakistan beyond the university and promote rainwater harvesting across **Islamabad**. Collaborate with relevant institutions, including the **Capital Development Authority (CDA)**, to encourage household-level and institutional rainwater harvesting and build public awareness.

### Core Message
**"Rainwater is not waste; it is a valuable resource."** By harvesting, storing, and utilizing it responsibly, we can conserve water, reduce pressure on existing water resources, and contribute to a more sustainable future.

### Website Objective
Present Rain Bank Pakistan as a **professional environmental and water-conservation initiative**. Highlight vision, mission, practical activities, awareness campaigns, achievements, team, documentaries, and future plans. Design must be **modern, professional, visually engaging**, focused on sustainability, rainwater harvesting and community participation.

---

### Meet the Ideas Lab Organization
Ideas Lab is an organization dedicated to innovation, leadership, and meaningful initiatives for a sustainable future. As the organizational platform behind Rain Bank Pakistan, Ideas Lab brings together dedicated individuals working towards water conservation, community awareness, and positive environmental change.

### Mentor
**Prof. Dr. Noreen Saher**

### Leadership & Members
| Name | Role |
|---|---|
| Ayesha Saleem | Managing Director |
| Wajeeha Farhat | Co-Managing Director |
| Saba Shah | Director Administration |
| Aiza Afzaal | Director Marketing |
| Saliha Sabbih | Director Coordination |
| Rukha | Director of Production |
| Irsa Saman | HR Director |
| Suniya Iqbal | Additional Director HR |
| Hajra Malik | Additional Director Marketing |

> Display the mentor first (featured card), then Managing Director + Co-Managing Director, then the rest in a clean grid. Keep the order and spelling exactly as given.

---

## 3. CONTENT RULES (IMPORTANT)

- **Do not invent** statistics, awards, partner names, dates, phone numbers, emails, or social links.
- Where data is missing (achievements numbers, documentary videos, gallery photos, contact info, social links), use **clearly marked placeholders** like `[ADD: number]`, and keep all placeholders in ONE file: `src/data/content.js` so I can edit them easily.
- General educational facts (e.g. "how rainwater harvesting works") are allowed, but keep them generic, accurate and non-numeric unless I provide numbers.
- Always state that harvested rainwater is for **non-drinking use**.
- Tone: warm, hopeful, professional, action-oriented. Simple English. No jargon.

---

## 4. DESIGN DIRECTION

**Theme: LIGHT ONLY** (no dark mode). Fresh, airy, clean, "rain-washed" feeling.

### Color palette (define as CSS variables / Tailwind tokens)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#F7FBFD` | page background (soft white-blue) |
| `--surface` | `#FFFFFF` | cards |
| `--primary` | `#0E7FB8` | rain blue — buttons, links |
| `--primary-dark` | `#0A4F7A` | headings, footer accents |
| `--aqua` | `#38BDF8` | highlights, gradients |
| `--eco` | `#2E9E6B` | sustainability green accents |
| `--leaf-soft` | `#E6F6EE` | soft green sections |
| `--water-soft` | `#E6F4FB` | soft blue sections |
| `--text` | `#0F2A3D` | body text |
| `--muted` | `#5B7083` | secondary text |

Ensure WCAG AA contrast on all text.

### Typography
- Headings: **Poppins** or **Plus Jakarta Sans** (600–700)
- Body: **Inter** (400–500)
- Fluid type scale using `clamp()`. Generous line-height (1.6 body).

### Visual style
- Soft glassmorphism cards, large rounded corners (20–28px), subtle shadows
- Water-themed SVG dividers (wavy section separators)
- Rain-drop, ripple and leaf motifs (inline SVG, no heavy images)
- Lots of whitespace, strong visual hierarchy, big confident hero
- Use real-looking placeholder imagery via gradient/SVG illustrations; clearly mark where real photos go (IIUI Kitchen Garden, team, events)

---

## 5. ANIMATION & INTERACTION (modern, but tasteful and performant)

Use **Framer Motion** (or GSAP ScrollTrigger if you judge it better — justify in one line).

1. **Hero:** subtle falling-raindrop animation (CSS/SVG/canvas, light, ~20–30 drops), headline word-by-word reveal, animated tagline, floating drop shapes with parallax
2. **Water-fill effect:** a "Rain Bank" tank/jar graphic that fills as the user scrolls (ties into the brand name)
3. **Scroll reveal:** fade-up / stagger for cards and text
4. **Ripple effect** on buttons click and on card hover
5. **Count-up numbers** in the Impact section (only when real numbers are provided; otherwise show placeholders without animation)
6. **Animated wave dividers** between sections
7. **Sticky glass navbar** that shrinks on scroll + active-section highlight + smooth scrolling
8. **Interactive "How Rainwater Harvesting Works" diagram:** Rain → Roof → Pipe → Tank → Use (4–5 steps, animated flow, hover/tap to see detail)
9. **Timeline** animation for Future Goals
10. **Team cards:** hover lift + soft glow

Rules:
- Respect `prefers-reduced-motion` (disable heavy animations)
- 60fps, animate only `transform` and `opacity`
- No animation that blocks reading or interaction

---

## 6. SITE STRUCTURE

Single-page (smooth-scroll) layout with these sections — and a top navbar linking to them:

1. **Hero** — logo/name, tagline, one-line mission, CTAs: "Join the Movement" and "Learn How It Works"
2. **About Rain Bank Pakistan** — about text + what rainwater is used for (6 icon cards: household cleaning, washroom cleaning, kitchen cleaning, outdoor washing, gardening, watering plants) + "non-drinking use" note
3. **Vision & Mission** — vision large quote card; 6 mission points as an icon grid
4. **How It Works** — interactive harvesting diagram (see animation #8)
5. **Our Practical Work** — IIUI Kitchen Garden case study (image placeholders, story layout, before/after-style presentation)
6. **Awareness Campaigns** — card grid with placeholders for campaigns/events
7. **Impact & Achievements** — count-up stat cards (placeholders)
8. **Documentaries & Media** — video cards (YouTube embed placeholders, lazy-loaded) + gallery with lightbox
9. **Future Goals** — animated timeline: expand across Islamabad, collaborate with CDA and relevant institutions, household & institutional harvesting, public awareness
10. **Meet Ideas Lab** — organization intro, mentor featured card, leadership grid (all 9 members)
11. **Get Involved / Contact** — volunteer/collaborate CTA, simple contact form (frontend only, validated, with success state), social links placeholders
12. **Footer** — logo, tagline, quick links, "An initiative of Ideas Lab", copyright

Add a closing **Core Message banner** ("Rainwater is not waste; it is a valuable resource.") before the footer.

---

## 7. UX REQUIREMENTS (apply `ux-heuristics`)

- Mobile-first, fully responsive (360px → 1440px+), tested at 360, 768, 1024, 1440
- Clear navigation, visible focus states, large tap targets (min 44px)
- Hamburger menu on mobile with smooth animation
- One primary CTA per viewport; consistent button styles
- Fast: lazy-load images/videos, optimized SVG, no layout shift
- Accessibility: semantic HTML (`header/nav/main/section/footer`), alt text, ARIA labels where needed, keyboard navigable, skip-to-content link
- Form: inline validation, clear errors, success message
- Add a subtle "Back to top" button
- **SEO:** proper `<title>`, meta description, Open Graph tags, heading hierarchy (single H1), favicon (water-drop SVG)

---

## 8. TECH STACK

- **Vite + React** (JavaScript, not TypeScript — keep logic simple)
- **Tailwind CSS**
- **Framer Motion**
- **lucide-react** icons
- Keep code simple and readable: small components, minimal abstractions, no over-engineering

Suggested structure:

```
src/
  components/   (Navbar, Hero, About, VisionMission, HowItWorks, PracticalWork,
                 Campaigns, Impact, Media, FutureGoals, Team, Contact, Footer,
                 RainDrops, WaveDivider, WaterFill, SectionTitle, Button)
  data/content.js   ← ALL text, team, placeholders live here
  styles/index.css  ← tokens + base styles
  App.jsx, main.jsx
```

---

## 9. WORKFLOW (follow strictly, phase by phase)

**Phase 1 — Plan:** List skills used, design tokens, component list, folder structure. Wait for my "go".
**Phase 2 — Setup:** Project scaffold, Tailwind config with tokens, fonts, `content.js` with all data above.
**Phase 3 — Core layout:** Navbar, Hero (with rain animation), About, Vision & Mission.
**Phase 4 — Interactive:** How It Works diagram, Water-fill, Practical Work, Campaigns.
**Phase 5 — Proof & people:** Impact, Media/Gallery, Future Goals, Team (Ideas Lab), Contact, Footer.
**Phase 6 — Polish:** Animations tuning, reduced-motion, responsive fixes, accessibility pass, SEO, performance.
**Phase 7 — Review:** Run `ux-heuristics` review, fix issues, output final checklist and run instructions.

After each phase: run the dev server, fix errors, and give a 3-line summary of what was done. Prefer **complete working files** over partial snippets. If you edit existing code, make **minimal changes**.

---

## 10. DEFINITION OF DONE (checklist)

- [ ] All content from Section 2 present and spelled correctly (names, roles, IIUI, CDA)
- [ ] Light theme only, consistent palette, water/eco feeling
- [ ] Smooth, tasteful animations; reduced-motion respected
- [ ] Fully responsive and keyboard-accessible
- [ ] No invented facts; all placeholders centralized in `content.js` and clearly marked
- [ ] Lighthouse targets: Performance 90+, Accessibility 95+, SEO 95+
- [ ] `npm run dev` works with zero console errors; `npm run build` succeeds
- [ ] README with: how to run, how to edit content, how to replace placeholders/images, how to deploy (Vercel/Netlify)

---

## 11. START NOW

Begin with **Phase 1 (Plan)** only. Show the plan, then wait for my approval before writing code.
