# Paul Light Portfolio Redesign

## Objective

Replace the existing generic blue and purple portfolio with a distinctive, mobile-first portfolio that presents Paul Light as a senior product engineer, technical lead, CTO, and full-stack developer who has been building since 2019 and is now deepening his work in AI engineering and machine learning.

The site must feel minimal, retro, and editorial. It uses a warm cream hero inspired by the supplied reference, then makes one deliberate transition into a charcoal portfolio body with burnt orange as the only accent.

## Audience

- Founders and companies hiring a senior engineer or technical lead
- Product teams seeking full-stack, AI, or machine-learning expertise
- Investors and collaborators evaluating product depth and execution range

## Design Read

This is a developer portfolio for clients and hiring teams, using a minimal retro-computing and editorial language with oversized typography, authentic product media, sharp layouts, and restrained interaction.

## Design Dials

- `DESIGN_VARIANCE: 7` - asymmetric editorial compositions on desktop, strict single-column flow on mobile
- `MOTION_INTENSITY: 5` - purposeful hero and scroll reveals with no continuous decorative animation
- `VISUAL_DENSITY: 4` - enough metadata to establish technical credibility without turning the portfolio into a dashboard

## Visual System

### Palette

- Warm cream canvas: `#F1E7D8`
- Charcoal body: `#171716`
- Burnt orange accent: `#E8692E`
- Warm off-white text: `#F4EFE7`
- Muted stone text: `#A9A197`
- Dark divider: `#32302D`

Orange is the only accent color. Pure black, pure white, neon glows, and gradient text are not used.

### Typography

- Display: self-hosted Archivo variable
- Technical metadata: self-hosted IBM Plex Mono
- Headline style: oversized, tight, conversational, and limited to two desktop lines

### Shape System

- Sections, project frames, buttons, and form controls use sharp corners or a minimal 2px radius.
- The two image capsules embedded in the hero headline are the only fully rounded media elements.
- Project images never carry overlaid tags or decorative labels.

## Information Architecture

1. Compact navigation
2. Reference-inspired hero
3. Featured project sequence
4. Complete project archive
5. Experience and capabilities
6. NDA-protected and mobile work
7. Contact and footer

The current standalone skills, services, process, and testimonial sections are removed. Their useful information is consolidated into the experience narrative and project metadata.

## Hero

The hero uses a warm cream canvas and a compact navigation no taller than 72px. Its primary composition is:

> Hello [portrait capsule], I'm Paul  
> I build [project capsule] intelligent products.

Supporting copy:

> Building full-stack products since 2019, now focused on AI engineering and machine learning.

The first capsule uses Paul's existing portrait. The second uses a real or generated AI-product visual. The mobile layout preserves the reading order and scales the capsules with the headline rather than separating them into unrelated cards.

Primary CTA: `View work`  
Secondary CTA: `Email Paul`

## Project Model

Every project record includes:

- Name
- Public URL when available
- Contribution role
- Product category
- Concise outcome-oriented description
- Technology or capability tags
- Local 16:10 meta image
- Image alt text
- Public or NDA visibility state

Roles are assigned conservatively and case-by-case from: Developer, Full-stack Engineer, Technical Lead, CTO, AI Engineer, and Founder.

### Featured Work

Six projects receive large editorial treatments:

- XUM AI
- LinguaLink AI
- DovesMind
- TrustPay
- Top100 Africa Future Leaders
- LabX Code Editor

The compositions vary between full-width media, asymmetric image-and-copy layouts, and a restrained sticky sequence. Mobile always collapses to image first, then text and metadata.

### Project Archive

The archive contains the remaining named work:

- World Robotic System
- HelpOnHire
- CirclePay
- Edutu
- TURNVE
- MyAppCEO
- Cresciva Capital
- Additional mobile applications

Each project has its own visible image. Public projects use current website screenshots. Private, local, unreleased, or inaccessible products use generated editorial meta images that are clearly presented as project artwork rather than fabricated UI screenshots.

## Experience Narrative

The experience section states that Paul has been building since 2019 and has worked across developer, full-stack, technical-lead, CTO, and founder responsibilities. It describes the present transition into AI engineering and machine learning as an expansion of an established product-engineering foundation.

The page may say `8 calendar years building` while pairing it with `since 2019` to keep the timeline explicit.

Capabilities are grouped into three concise areas:

- Product and full-stack engineering
- Technical leadership and platform architecture
- AI engineering and machine learning

## NDA and Mobile Work

One dedicated section acknowledges that additional production work cannot be shown because of NDAs. It avoids invented client details or metrics. A custom editorial illustration represents protected systems, while a separate media composition represents mobile applications without pretending to be a real unpublished interface.

## Illustration Strategy

Custom raster illustrations are generated in the site palette for:

- AI and machine-learning transition
- NDA-protected systems
- Mobile product work
- Hero AI-product capsule if a suitable real crop is unavailable

Illustrations use editorial collage, scan texture, halftone, and technical imagery. They must not contain fake dashboards, fake metrics, illegible interface text, or generic 3D blobs.

## Motion System

Use the existing `motion/react` package.

- Hero headline and capsules reveal in a short stagger to establish hierarchy.
- Project media reveals with clip and transform animation when entering the viewport.
- Featured project sections use scroll progress only where it communicates sequence.
- Hover states expose image color or shift the orange action rule.
- Buttons move by at most one pixel on active press.
- No marquee, custom cursor, infinite pulse, or decorative scroll cue.
- No `window` scroll listeners.
- All motion honors reduced-motion preferences.

On mobile, all scroll-linked effects degrade to opacity and small vertical transforms. There is no scroll hijacking or heavy parallax.

## Responsive Rules

- Base layout is designed at 360-430px first.
- Content uses a 16px mobile gutter and grows to a 24-32px desktop gutter.
- Navigation becomes a full-width cream menu panel on small screens.
- Hero headline remains legible without horizontal overflow.
- Multi-column project compositions collapse to one column below 768px.
- Project screenshots maintain reserved aspect ratios to prevent layout shift.
- All interactive targets are at least 44px tall.

## Accessibility

- Semantic landmarks and heading order
- Keyboard-operable navigation and menu
- Visible focus states using orange and high-contrast outlines
- WCAG AA color contrast for controls and body copy
- Descriptive alt text for every project image and illustration
- Reduced-motion support
- Contact form retains labels above inputs and provides clear validation states

## SEO and Social Metadata

- Preserve the existing single-page route and section anchor names where useful.
- Update the title and description around senior product engineering and AI/ML.
- Add canonical URL support and structured Person data.
- Create a 1200x630 Open Graph image for the portfolio.
- Add Open Graph and Twitter image metadata.
- Keep project URLs as real outbound links; unavailable work does not use placeholder `#` links.

## Testing and Verification

- Data test ensures every project has a role, description, image, alt text, and valid public URL or explicit private state.
- TypeScript check and production build.
- Browser verification at mobile, tablet, and desktop widths.
- Verify menu, anchor navigation, focus order, links, form states, and reduced-motion rendering.
- Confirm every project image loads and no placeholder URL remains.
- Run the design-taste pre-flight audit, including zero visible em-dashes, one accent color, consistent shapes, and no fake UI screenshots.

## Non-goals

- Building separate case-study routes in this iteration
- Inventing metrics, client testimonials, or NDA details
- Replacing the portfolio with a terminal simulation
- Adding a CMS or backend
