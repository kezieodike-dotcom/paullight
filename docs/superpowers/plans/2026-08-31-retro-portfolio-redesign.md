# Retro Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Paul Light's portfolio as a mobile-first, cream-to-charcoal retro editorial experience with authentic project screenshots, custom illustrations, case-by-case engineering roles, and restrained Motion scroll behavior.

**Architecture:** Replace the current 846-line portfolio component with a composition of focused React sections backed by a typed project-data module. Store all media locally under `public/` so project cards and social metadata are deterministic. Use Tailwind v4 for layout, CSS variables for theme tokens, and `motion/react` leaf components for reduced-motion-aware interaction.

**Tech Stack:** React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4, Motion, Fontsource Archivo Variable, Fontsource IBM Plex Mono, Lucide React (existing single icon family), Node test runner through `tsx`

**Spec:** `docs/superpowers/specs/2026-08-31-retro-portfolio-redesign.md`

## Global Constraints

- Palette is cream `#F1E7D8`, charcoal `#171716`, orange `#E8692E`, off-white `#F4EFE7`, stone `#A9A197`, and divider `#32302D`.
- Orange is the only accent. Do not use pure black, pure white, neon glows, or gradient text.
- Use self-hosted Archivo Variable for display and IBM Plex Mono for metadata.
- Use sharp corners throughout. Only the two hero media capsules use full rounding.
- Preserve the single-page route and stable `#home`, `#about`, `#projects`, and `#contact` anchors.
- Every project needs a local image, descriptive alt text, role, category, description, and either a valid public URL or an explicit private state.
- Do not invent metrics, testimonials, client details, or NDA details.
- Use no visible em-dash or en-dash characters.
- Use `motion/react`; never attach a `window` scroll listener.
- Respect `prefers-reduced-motion`; mobile uses only opacity and small transform reveals.
- Design from 360px first; multi-column sections collapse below 768px and controls are at least 44px tall.

---

### Task 1: Establish the typed project catalog and validation test

**Files:**
- Create: `src/data/projects.ts`
- Create: `src/data/projects.test.ts`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Produces: `Project`, `ProjectRole`, `ProjectVisibility`, `featuredProjects`, `archiveProjects`, and `allProjects`
- `Project` fields: `slug`, `name`, `url`, `role`, `category`, `description`, `tags`, `image`, `imageAlt`, `featured`, `visibility`

- [ ] **Step 1: Add the failing catalog validation test**

```ts
import assert from "node:assert/strict";
import test from "node:test";
import { allProjects } from "./projects";

test("every project has complete portfolio metadata", () => {
  assert.ok(allProjects.length >= 14);
  for (const project of allProjects) {
    assert.match(project.image, /^\/projects\/.+\.(webp|png|jpg)$/);
    assert.ok(project.imageAlt.length >= 12);
    assert.ok(project.description.length >= 40);
    assert.ok(project.role.length > 0);
    assert.ok(project.url || project.visibility !== "public");
    assert.notEqual(project.url, "#");
  }
});

test("featured and archive projects form one unique catalog", () => {
  assert.equal(new Set(allProjects.map(({ slug }) => slug)).size, allProjects.length);
  assert.equal(allProjects.filter(({ featured }) => featured).length, 6);
});
```

- [ ] **Step 2: Add `"test": "tsx --test src/**/*.test.ts"` and run it to verify failure**

Run: `npm test --workspaces=false`

Expected: FAIL because `src/data/projects.ts` does not exist.

- [ ] **Step 3: Implement the catalog**

Create the exported types and records for XUM AI, LinguaLink AI, DovesMind, TrustPay, Top100 Africa Future Leaders, LabX Code Editor, World Robotic System, HelpOnHire, CirclePay, Edutu, TURNVE, MyAppCEO, Cresciva Capital, and Mobile Applications. Use conservative case-by-case roles from Developer, Full-stack Engineer, Technical Lead, CTO, AI Engineer, and Founder. Public domains use `https://` URLs; internal and NDA-safe entries set `url: null` and `visibility: "private"`.

- [ ] **Step 4: Run the catalog tests**

Run: `npm test --workspaces=false`

Expected: PASS with 2 tests and 0 failures.

- [ ] **Step 5: Commit the catalog**

```bash
git add package.json package-lock.json src/data/projects.ts src/data/projects.test.ts
git commit -m "feat: add verified portfolio project catalog"
```

### Task 2: Acquire and optimize authentic project media and editorial illustrations

**Files:**
- Create: `public/projects/*.webp`
- Create: `public/illustrations/ai-engineering.webp`
- Create: `public/illustrations/nda-systems.webp`
- Create: `public/illustrations/mobile-products.webp`

**Interfaces:**
- Consumes: image paths defined in `src/data/projects.ts`
- Produces: local 16:10 project media plus three editorial illustrations

- [ ] **Step 1: Capture each public homepage at desktop width**

Use browser automation at 1440x900 for `worldroboticsystem.com`, `helponhire.com`, `xumai.app`, `dovesmind.com`, `lingualink.ai`, `edutu.org`, `turnve.com`, `top100afl.com`, and `trustpayhq.com`. Save a clean above-the-fold capture for each reachable site.

- [ ] **Step 2: Capture local products where a runnable source exists**

Use the existing local MyAppCEO and LabX applications when they can run safely. If a local product cannot be rendered, use generated editorial artwork rather than a fabricated dashboard.

- [ ] **Step 3: Generate private-work illustrations**

Generate three landscape raster illustrations with this common art direction: editorial technology collage, 1970s computer-manual influence, charcoal ink, burnt orange overlays, cream paper, halftone and scan texture, no text, no logos, no fake interface, no gradients, 16:10.

- [ ] **Step 4: Normalize media**

Crop assets to 1600x1000 or an equivalent 16:10 ratio, convert to WebP, retain readable source detail, and keep each file below 500KB where possible.

- [ ] **Step 5: Verify every catalog image exists**

Run:

```bash
node -e 'const fs=require("fs"); for (const f of fs.readdirSync("public/projects")) console.log(f)'
```

Expected: one named image for every project catalog entry.

- [ ] **Step 6: Commit project media**

```bash
git add public/projects public/illustrations
git commit -m "assets: add project media and editorial illustrations"
```

### Task 3: Build the design tokens, base styles, and motion primitives

**Files:**
- Create: `src/components/portfolio/Reveal.tsx`
- Modify: `src/index.css`
- Modify: `src/main.tsx`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Produces: `Reveal({ children, className, delay })`
- Produces: global `.shell`, `.eyebrow`, `.text-link`, `.focus-ring`, and media-frame styles

- [ ] **Step 1: Install self-hosted fonts**

Run: `npm install --workspaces=false @fontsource-variable/archivo @fontsource/ibm-plex-mono`

- [ ] **Step 2: Import fonts once in `src/main.tsx`**

```ts
import "@fontsource-variable/archivo";
import "@fontsource/ibm-plex-mono/400.css";
```

- [ ] **Step 3: Replace the generic theme**

Define the exact global tokens from this plan, use Archivo for display and body, IBM Plex Mono only for metadata, add accessible selection/focus styles, set smooth anchor scrolling only outside reduced-motion mode, and remove Google Fonts, blue/purple gradients, glass helpers, and rounded-button helpers.

- [ ] **Step 4: Implement `Reveal`**

```tsx
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 5: Run tests and typecheck**

Run: `npm test --workspaces=false && npm run lint --workspaces=false`

Expected: both commands exit 0.

- [ ] **Step 6: Commit the foundation**

```bash
git add package.json package-lock.json src/main.tsx src/index.css src/components/portfolio/Reveal.tsx
git commit -m "feat: establish retro portfolio design system"
```

### Task 4: Implement navigation and reference-inspired hero

**Files:**
- Create: `src/components/portfolio/Navigation.tsx`
- Create: `src/components/portfolio/Hero.tsx`
- Modify: `src/components/Portfolio.tsx`

**Interfaces:**
- `Navigation` consumes no props and links to stable page anchors
- `Hero` consumes no props and renders the supplied approved message

- [ ] **Step 1: Implement the accessible navigation**

Build a 64-72px cream navigation with the `Paul Light` wordmark, Work/About/Contact links, and an accessible mobile menu button. The button exposes `aria-expanded`, the menu closes after navigation, and all targets are at least 44px high.

- [ ] **Step 2: Implement the hero composition**

Render the approved two-line headline with `/paul-nwosu.png` in the portrait capsule and one local project/AI image in the second capsule. Limit support copy to 20 words and use `View work` and `Email Paul` as the only hero intents.

- [ ] **Step 3: Add motivated load motion**

Use one short stagger for words and capsules. The animation establishes reading hierarchy; reduced motion renders the final state immediately.

- [ ] **Step 4: Verify mobile layout manually at 360px**

Confirm no horizontal overflow, headline remains readable, CTAs are visible in the first viewport, and capsules stay within the line box.

- [ ] **Step 5: Run typecheck and build**

Run: `npm run lint --workspaces=false && npm run build --workspaces=false`

Expected: both commands exit 0.

- [ ] **Step 6: Commit the hero**

```bash
git add src/components/Portfolio.tsx src/components/portfolio/Navigation.tsx src/components/portfolio/Hero.tsx
git commit -m "feat: add editorial portfolio hero"
```

### Task 5: Implement featured work and the complete project archive

**Files:**
- Create: `src/components/portfolio/FeaturedWork.tsx`
- Create: `src/components/portfolio/ProjectArchive.tsx`
- Modify: `src/components/Portfolio.tsx`

**Interfaces:**
- `FeaturedWork({ projects }: { projects: Project[] })`
- `ProjectArchive({ projects }: { projects: Project[] })`

- [ ] **Step 1: Implement the featured sequence**

Build six editorial project treatments with varied composition. Keep metadata outside images and show name, role, category, short description, tags, and a `Visit project` link only for public URLs.

- [ ] **Step 2: Add restrained scroll behavior**

Use `useScroll` and `useTransform` only in a dedicated media leaf to reveal project imagery and communicate sequence. Disable transforms for reduced motion and use plain reveal animation on mobile.

- [ ] **Step 3: Implement the archive**

Render the remaining projects in a two-column desktop and one-column mobile layout. Every project retains a real local image and visible role metadata. Do not use equal three-column cards or image-overlay pills.

- [ ] **Step 4: Test every outbound link and media path**

Extend `projects.test.ts` to parse each public URL with `new URL(project.url)` and verify each `public` image path exists on disk.

- [ ] **Step 5: Run tests, typecheck, and build**

Run: `npm test --workspaces=false && npm run lint --workspaces=false && npm run build --workspaces=false`

Expected: all commands exit 0.

- [ ] **Step 6: Commit project sections**

```bash
git add src/components/Portfolio.tsx src/components/portfolio/FeaturedWork.tsx src/components/portfolio/ProjectArchive.tsx src/data/projects.test.ts
git commit -m "feat: showcase complete engineering portfolio"
```

### Task 6: Implement experience, NDA, mobile work, and contact sections

**Files:**
- Create: `src/components/portfolio/Experience.tsx`
- Create: `src/components/portfolio/PrivateWork.tsx`
- Create: `src/components/portfolio/Contact.tsx`
- Create: `src/components/portfolio/Footer.tsx`
- Modify: `src/components/Portfolio.tsx`

**Interfaces:**
- Each section is a prop-free presentational component
- `Contact` uses a `mailto:` submission path and does not imply a backend form service

- [ ] **Step 1: Implement the experience narrative**

State `Building since 2019` and `8 calendar years`, then group capabilities into Product and full-stack engineering, Technical leadership and architecture, and AI engineering and machine learning. Avoid fake percentages and redundant skill pills.

- [ ] **Step 2: Implement private and mobile work**

Use the generated NDA and mobile illustrations with plain copy explaining that additional work cannot be shown publicly. Do not invent company names, metrics, or interface details.

- [ ] **Step 3: Implement contact and footer**

Use one contact intent, `Email Paul`, paired with the existing email and phone. Remove the non-functional form, privacy links, terms links, and placeholder social links unless they have real destinations.

- [ ] **Step 4: Run the copy audit**

Run: `rg -n '[—–]|John Doe|Acme|Seamlessly|Revolutionize|href="#"' src index.html`

Expected: no visible-copy or placeholder-link matches.

- [ ] **Step 5: Run tests, typecheck, and build**

Run: `npm test --workspaces=false && npm run lint --workspaces=false && npm run build --workspaces=false`

Expected: all commands exit 0.

- [ ] **Step 6: Commit supporting sections**

```bash
git add src/components/Portfolio.tsx src/components/portfolio/Experience.tsx src/components/portfolio/PrivateWork.tsx src/components/portfolio/Contact.tsx src/components/portfolio/Footer.tsx
git commit -m "feat: add engineering narrative and contact flow"
```

### Task 7: Add portfolio social metadata and final Open Graph image

**Files:**
- Create: `public/og-paul-light.jpg`
- Modify: `index.html`
- Modify: `metadata.json`

**Interfaces:**
- Produces: 1200x630 Open Graph image and matching HTML metadata

- [ ] **Step 1: Create the Open Graph image**

Create a 1200x630 cream, charcoal, and orange social image using the finished hero composition, Paul's portrait, and readable `Paul Light` / `Product Engineer + AI` typography.

- [ ] **Step 2: Update metadata**

Set title and description around senior product engineering and AI/ML. Add `og:image`, image dimensions, Twitter image, theme color, and JSON-LD `Person` data. Do not invent social URLs.

- [ ] **Step 3: Verify metadata and production output**

Run: `npm run build --workspaces=false && rg -n 'og:image|twitter:image|application/ld\+json' index.html dist/index.html`

Expected: build exits 0 and all three metadata markers appear in source and output.

- [ ] **Step 4: Commit metadata**

```bash
git add index.html metadata.json public/og-paul-light.jpg
git commit -m "feat: add portfolio social metadata"
```

### Task 8: Perform final visual, responsive, accessibility, and pre-flight verification

**Files:**
- Modify only files needed to resolve discovered verification defects

**Interfaces:**
- Consumes the completed portfolio
- Produces a verified mobile-first release candidate

- [ ] **Step 1: Run the complete automated suite**

Run: `npm test --workspaces=false && npm run lint --workspaces=false && npm run build --workspaces=false`

Expected: all commands exit 0.

- [ ] **Step 2: Verify in a real browser**

Inspect at 390x844, 768x1024, and 1440x1000. Confirm hero fit, menu operation, heading order, section anchors, image loading, outbound links, focus visibility, no horizontal overflow, and no console errors.

- [ ] **Step 3: Verify reduced motion**

Emulate `prefers-reduced-motion: reduce`; confirm the full page remains visible and no scroll-linked transform hides content.

- [ ] **Step 4: Run the mechanical pre-flight scans**

```bash
rg -n '[—–]|href="#"|picsum|unsplash|randomuser|text-gradient|glass|rounded-3xl|animate-pulse|window\.addEventListener\(.scroll' src index.html
```

Expected: no matches.

- [ ] **Step 5: Check repository state and final diff**

Run: `git status --short && git diff --check && git log --oneline -8`

Expected: no whitespace errors and only intentional changes.

- [ ] **Step 6: Commit any verification fixes**

```bash
git add src public index.html metadata.json package.json package-lock.json
git commit -m "fix: complete portfolio verification pass"
```
