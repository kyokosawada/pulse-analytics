# SaaS Landing Page - Design Specification

## Concept

A modern, conversion-focused SaaS startup landing page for an analytics/productivity platform. Think clean, techy, and confident — the kind of product site that makes you want to sign up immediately. Balances clarity with creative expression, using bold gradients, micro-interactions, and smart whitespace to communicate innovation and trustworthiness.

**Inspiration:** Linear, Vercel, Stripe, Raycast, Arc Browser — companies known for stunning marketing sites that balance polish with personality.

---

## Color Palette

| Role | Color | Hex | Tailwind Config Key |
|------|-------|-----|---------------------|
| Background (Primary) | Pure White | `#FFFFFF` | `bg-primary` |
| Background (Secondary) | Cool Gray | `#F8FAFC` | `bg-secondary` |
| Background (Dark Section) | Near Black | `#0B1120` | `bg-dark` |
| Background (Dark Surface) | Dark Blue | `#131C31` | `bg-dark-surface` |
| Text (Primary) | Dark Slate | `#0F172A` | `text-primary` |
| Text (Secondary) | Slate Gray | `#64748B` | `text-secondary` |
| Text (On Dark) | White | `#F1F5F9` | `text-on-dark` |
| Accent (Primary) | Electric Indigo | `#6366F1` | `accent` |
| Accent (Primary Hover) | Deeper Indigo | `#4F46E5` | `accent-hover` |
| Accent (Secondary) | Cyan | `#06B6D4` | `accent-secondary` |
| Gradient Start | Violet | `#7C3AED` | `gradient-start` |
| Gradient End | Indigo | `#4F46E5` | `gradient-end` |
| Success | Emerald | `#10B981` | `success` |
| Border | Light Gray | `#E2E8F0` | `border-default` |
| Border (Dark) | Dark Border | `#1E293B` | `border-dark` |

### Gradient Definitions
- **Primary gradient:** `linear-gradient(135deg, #7C3AED, #4F46E5, #06B6D4)` — Used for hero accents, CTAs, and highlight elements
- **Glow effect:** Radial gradient with accent color at 20% opacity — Used as background glow behind hero
- **Mesh gradient (hero bg):** Subtle multi-color mesh using indigo, violet, and cyan at very low opacity on the dark hero section

### Usage Guidelines
- The site alternates between light sections and one dark hero section
- Gradients are used on CTAs, headings (gradient text), and decorative blobs
- Never use gradients on body text — only headings, buttons, and decorative elements
- Green is reserved for "success" states and pricing check marks

---

## Typography

### Font Pairing
- **Headings:** [Inter](https://fonts.google.com/specimen/Inter) — Clean, modern geometric sans-serif with excellent screen rendering
- **Body / UI:** [Inter](https://fonts.google.com/specimen/Inter) — Same family for consistency (vary weights for hierarchy)
- **Monospace (code snippets):** [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) — For any code or technical text

### Scale

| Element | Font | Size (Desktop) | Size (Mobile) | Weight | Notes |
|---------|------|----------------|---------------|--------|-------|
| Hero Title | Inter | 64px / 4rem | 36px / 2.25rem | 800 | Gradient text or white on dark |
| Section Title | Inter | 40px / 2.5rem | 28px / 1.75rem | 700 | Dark slate on light sections |
| Subsection Title | Inter | 24px / 1.5rem | 20px / 1.25rem | 600 | |
| Feature Title | Inter | 20px / 1.25rem | 18px / 1.125rem | 600 | |
| Body Text | Inter | 16px / 1rem | 16px / 1rem | 400 | Line height 1.75 |
| Body Large | Inter | 18px / 1.125rem | 16px / 1rem | 400 | For hero subtitle, intros |
| Small Text | Inter | 14px / 0.875rem | 14px / 0.875rem | 400 | |
| Button Text | Inter | 15px / 0.9375rem | 15px / 0.9375rem | 500 | |
| Badge / Label | Inter | 13px / 0.8125rem | 13px / 0.8125rem | 500 | Uppercase, tracking wide |
| Code | JetBrains Mono | 14px / 0.875rem | 13px / 0.8125rem | 400 | |

### Typography Rules
- Headings use tight line-height (1.1-1.2) with tight letter-spacing (-0.02em)
- Body uses relaxed line-height (1.75) for readability
- Max paragraph width: 640px (for readability)
- Use font-weight variation (400-800) to create hierarchy within Inter
- Badges and labels are uppercase with wide tracking (0.05em)

---

## Layout Structure

### 1. Navigation (Fixed/Sticky)
- Clean white bar with subtle bottom border, blurs on scroll (backdrop-blur)
- Logo (left): Product name in bold Inter + small icon/mark
- Nav links (center): Features, Pricing, Docs, Blog
- CTAs (right): "Log In" (text link), "Get Started" (primary button with gradient)
- Mobile: Hamburger → slide-down panel with nav links
- Adds subtle shadow on scroll

### 2. Hero Section
- Dark background (#0B1120) with subtle mesh gradient glow
- Large bold headline with gradient text (violet → indigo → cyan)
- Subtitle in muted light text (1-2 lines describing value prop)
- Two CTAs side by side: "Start Free Trial" (gradient button), "Watch Demo" (ghost button with play icon)
- Below CTAs: Social proof strip — "Trusted by 10,000+ teams" with small grayscale company logos
- Hero image/product screenshot: Large, centered, with subtle glow shadow, slightly rotated/perspective
- Floating elements: Small glowing dots or grid pattern in background

### 3. Logo Cloud / Social Proof
- Light gray background section
- "Trusted by teams at" label
- Row of 5-6 grayscale company logos (placeholder logos)
- Logos animate in on scroll (fade + slight translate)

### 4. Features Grid
- Section title centered: "Everything you need to [value prop]"
- Subtitle: 1-2 lines of supporting text
- 3-column grid (2-column on tablet, 1-column on mobile)
- Each feature card:
  - Icon (gradient background circle or colored icon)
  - Title (20px, semibold)
  - Description (14-16px, secondary text color)
- 6 features total (2 rows of 3)
- Cards have subtle border, rounded-xl, hover: lift + shadow

### 5. Product Showcase / How It Works
- Alternating layout (image left / text right, then reversed)
- 3 key features deep-dived
- Each block:
  - Step number or badge ("Step 1", "Analytics", etc.)
  - Title (24px, bold)
  - Description paragraph
  - Optional: Bullet points with check icons (green)
  - Product screenshot/mockup on the opposite side
- Scroll-triggered fade-in animations

### 6. Metrics / Stats Bar
- Full-width section with accent background (gradient or dark)
- 3-4 large numbers in a row: "10K+ Teams", "99.9% Uptime", "5M+ Events/day", "4.9/5 Rating"
- Numbers animate up (count-up) when scrolled into view
- Brief label below each number

### 7. Testimonials
- Section title: "Loved by developers and teams"
- 3-column masonry or grid of testimonial cards
- Each card:
  - Quote text
  - Author name, title, company
  - Avatar (placeholder)
  - Optional: Star rating
- Cards have subtle borders, rounded corners
- One card highlighted with accent border or gradient border

### 8. Pricing
- Section title: "Simple, transparent pricing"
- Subtitle: "No hidden fees. Cancel anytime."
- Monthly/Yearly toggle switch (yearly shows discount badge)
- 3 pricing tiers side by side:
  - **Free:** $0/mo — Basic features, good for individuals
  - **Pro:** $29/mo — Key plan, highlighted with gradient border and "Most Popular" badge
  - **Enterprise:** Custom — Full features, "Contact Sales"
- Each tier: Name, price, description, feature list with check/x icons, CTA button
- Pro tier is visually elevated (larger, border accent, filled CTA)

### 9. CTA Section
- Full-width dark section with gradient background
- Large heading: "Ready to get started?"
- Subtitle + email input inline with "Get Started" button
- Or two CTAs: "Start Free Trial" + "Talk to Sales"
- Subtle floating gradient orbs in background

### 10. Footer
- Dark background (#0B1120)
- 4-column layout:
  - **Product:** Features, Pricing, Integrations, Changelog
  - **Resources:** Blog, Docs, Guides, API Reference
  - **Company:** About, Careers, Press, Contact
  - **Legal:** Privacy, Terms, Security
- Bottom bar: Logo, copyright, social icons (GitHub, Twitter/X, LinkedIn)
- Newsletter signup (optional)

---

## Key UI Components

### Buttons
- **Primary (Gradient):** Gradient background (violet → indigo), white text, rounded-lg. Hover: Slight brightness increase + shadow. Active: Scale 0.98
- **Secondary (Ghost):** Transparent background, slate border, dark text. Hover: Light gray fill. On dark: white border, white text
- **Text Link:** Accent color text, no underline. Hover: Underline slides in

### Cards
- White background, `border border-gray-200`, `rounded-xl`
- Padding: 24px
- Hover: `shadow-lg` + slight translate-y (-2px)
- Transition: 200ms ease

### Badges / Pills
- Small rounded-full elements
- Gradient background or accent background at 10% opacity with accent text
- Used for "New", "Popular", "Beta" labels

### Toggle Switch (Pricing)
- Rounded-full track with accent background when active
- Smooth slide animation for the toggle knob

### Input Fields
- White background, gray border, rounded-lg
- Focus: Accent ring (ring-2 ring-indigo-500), border transitions
- Placeholder text in muted gray

### Product Screenshots
- Rounded-xl with subtle shadow (`shadow-2xl`)
- Optional: Thin border to define edges
- Slight perspective transform for hero placement
- Glow effect behind (accent color radial gradient at low opacity)

---

## Animation & Interaction Ideas

### Page Load
- Navigation fades in (200ms)
- Hero text: Staggered fade-up (each line 150ms delay)
- Hero image: Slides up from below with fade (400ms delay)
- Social proof logos: Stagger in from left (100ms each)
- Consider a subtle typewriter or word-reveal effect on the hero headline

### Scroll Animations (Framer Motion / Intersection Observer)
- **Fade Up:** Default entry for all sections — `opacity: 0 → 1`, `translateY: 20px → 0`
- **Stagger Children:** Feature cards, testimonials, pricing cards stagger (100-150ms gap)
- **Count Up:** Metrics section numbers animate from 0 to final value
- **Scale In:** Product screenshots scale from 0.95 to 1 with opacity

### Hover Effects
- **Feature cards:** Subtle lift (translateY -4px) + shadow increase
- **Pricing cards:** Scale 1.02 + shadow
- **Buttons:** Brightness shift + shadow for gradient buttons
- **Nav links:** Subtle color shift + underline animation
- **Logo cloud:** Logos go from grayscale to color on hover

### Special Effects
- **Gradient text:** Use `bg-clip-text text-transparent` with gradient for hero headline
- **Glow blobs:** Animated gradient circles in hero background (blur-3xl, opacity 30%)
- **Grid pattern:** Subtle dot grid pattern on dark sections (CSS or SVG)
- **Cursor glow:** Optional subtle radial gradient that follows cursor on hero section

### Transitions
- Section entries: `duration-700 ease-out`
- UI interactions: `duration-200 ease-in-out`
- Page navigation: Smooth scroll behavior globally

---

## Image Direction

### Visual Style
- **Mood:** Clean, bright, professional — tech-forward without being cold
- **Screenshots:** Product UI mockups in browser frames or clean device frames
- **People:** Diverse team photos for testimonials (if used)

### Placeholder Sources (Unsplash search terms)
- `dashboard UI` — For product screenshots
- `team working technology` — For about/social proof sections
- `abstract gradient` — For background textures
- `office modern` — For lifestyle shots if needed

### Product Mockup Approach
- Create fake product screenshots using placeholder data
- Use browser frame mockups (Figma-style rounded window chrome)
- Dark mode UI for screenshots (looks great on both light and dark sections)
- Chart/graph elements in screenshots should use the accent color palette

### Placeholder Logos
- Use generic geometric shapes or abbreviated text for "company" logos in the social proof section
- Style: Grayscale, similar sizing, evenly spaced

---

## Inspiration References

- **[Linear](https://linear.app)** — Best-in-class SaaS design, dark hero, clean layout, beautiful animations
- **[Vercel](https://vercel.com)** — Dark hero with gradient text, product-focused, developer-friendly
- **[Stripe](https://stripe.com)** — Gradient mastery, animated elements, polished micro-interactions
- **[Raycast](https://raycast.com)** — Dark theme, glow effects, beautiful typography
- **[Arc](https://arc.net)** — Playful yet professional, great use of color and motion
- **[SaaSFrame](https://www.saasframe.io)** — Curated collection of real SaaS landing pages

---

## Technical Notes

- Use Next.js App Router with server components where possible
- Inter is available as `next/font/google` — use the built-in optimization
- JetBrains Mono only needed if showing code snippets
- Framer Motion for scroll-triggered animations (lightweight React library)
- Use CSS `scroll-behavior: smooth` globally
- Gradient text: `bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400 bg-clip-text text-transparent`
- Pricing toggle can be client-side state only (no backend needed)
- All forms are static/demo — no backend submission
- Use Next.js Image component for all images
- Consider using CSS `backdrop-blur` for the sticky nav
- Ensure all gradient elements have fallback solid colors for accessibility
