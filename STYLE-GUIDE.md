# Style Guide

Design system and component reference for AI Courses — "The Modern Lyceum."

## Design Philosophy

> "Education as Ennoblement" — We treat the user not as a customer, but as a Protégé. Every interaction is designed to make the act of learning feel like a luxury — a quiet, deliberate investment in the self.

## Colors

### The Color Story: Organic Intelligence

| Name | Tailwind Class | Hex (Primary) | Usage |
|------|---------------|---------------|-------|
| Canvas | `canvas-200` | #EEEEEE | Primary background, "air," clinical clarity |
| Canvas Light | `canvas-50` | #FAFAFA | Elevated surfaces, hover states |
| Canvas Dark | `canvas-400` | #BDBDBD | Borders, dividers |
| Parchment | `parchment-300` | #D8C9A7 | "Deep Work" zones, notes, marginalia |
| Parchment Light | `parchment-50` | #FAF8F3 | Parchment card backgrounds |
| Parchment Dark | `parchment-600` | #9A8358 | Parchment accents, icons |
| Foundation | `foundation-600` | #5C6F2B | Progress, growth, completed modules |
| Foundation Light | `foundation-100` | #E6EDDA | Success backgrounds |
| Foundation Dark | `foundation-700` | #485823 | Hover states, emphasis |
| Catalyst | `catalyst-500` | #DE802B | CTAs, action buttons, "Eureka" moments |
| Catalyst Light | `catalyst-100` | #FDEAD4 | Alert backgrounds |
| Catalyst Dark | `catalyst-700` | #A74D16 | Hover states |
| Ink | `ink-800` | #3D3D3D | Primary body text |
| Ink Light | `ink-400` | #888888 | Secondary text, labels |
| Ink Dark | `ink-950` | #1A1A1A | Dark surfaces, footer |

### Color Usage Rules

- **Canvas** — Primary backgrounds, page "air," white cards
- **Parchment** — Notes sidebars, deep work zones, category chips, special cards
- **Foundation** — Progress bars, completed states, verified badges, success indicators
- **Catalyst** — Primary action buttons, star ratings, attention-grabbing elements
- **Ink** — Text, dark sections, footer, structural elements

## Typography

### The Intellectual Edge

| Element | Font | Class | Usage |
|---------|------|-------|-------|
| Display/Headings | DM Serif Display | `font-display` | Headlines, course titles, section headers |
| Body/Interface | Inter | `font-body` | Body text, labels, navigation, buttons |

### Size Scale

| Name | Class | Size | Usage |
|------|-------|------|-------|
| Hero | `text-hero` | 4.5rem | Landing page hero |
| Hero LG | `text-hero-lg` | 3.5rem | Section headers |
| Hero MD | `text-hero-md` | 2.75rem | Page titles |
| Hero SM | `text-hero-sm` | 2rem | Sub-page titles |
| Section | `text-section` | 1.5rem | Card titles |
| Body | `text-base` | 1rem | Body text |
| Small | `text-sm` | 0.875rem | Labels, secondary text |
| XS | `text-xs` | 0.75rem | Data labels, badges |

## Component Classes

### Buttons

| Class | Usage | Color |
|-------|-------|-------|
| `.btn-primary` | Primary actions, CTAs | Catalyst orange |
| `.btn-secondary` | Secondary actions | Transparent with ink border |
| `.btn-outline` | Tertiary actions | Transparent with canvas border |
| `.btn-foundation` | Growth/success actions | Foundation green |
| `.btn-dark` | Dark surface actions | Ink dark |

### Cards

| Class | Usage |
|-------|-------|
| `.card` | Standard white card with canvas border |
| `.course-card` | Course listing card with micro-nudge hover |
| `.parchment-card` | Deep Work zone card on parchment background |
| `.stat-card` | Dashboard stat display card |

### Forms

| Class | Usage |
|-------|-------|
| `.input` | Text inputs, selects, textareas |
| `.data-label` | Uppercase metadata labels (xs, semibold, tracking-widest) |

### Navigation

| Class | Usage |
|-------|-------|
| `.nav-link` | Header navigation links |
| `.sidebar-link` | Dashboard sidebar links (with `.active` state) |

### Badges

| Class | Usage |
|-------|-------|
| `.badge-verified` | Verified/approved status (foundation green) |
| `.badge-pending` | Pending review status (catalyst orange) |
| `.badge-draft` | Draft status (canvas gray) |
| `.badge-free` | Free course indicator (foundation filled) |

### Progress

| Class | Usage |
|-------|-------|
| `.progress-bar` | Progress track (canvas background) |
| `.progress-bar-fill` | Progress fill (foundation green, liquid flow) |

### Special

| Class | Usage |
|-------|-------|
| `.capstone` | Course completion celebration (foundation green wash) |
| `.category-chip` | Category filter chip (parchment tones) |
| `.divider` | Horizontal divider line |
| `.star-filled` / `.star-empty` | Star rating icons |

## Motion & Flow: The Stream of Consciousness

| Animation | Class | Duration | Usage |
|-----------|-------|----------|-------|
| Flow | `animate-flow` | 2s | Liquid progress bar |
| Fade Rise | `animate-fade-rise` | 0.7s | Content reveal on scroll |
| Fade In | `animate-fade-in` | 0.5s | Element appearance |
| Lift | `animate-lift` | 0.3s | Card hover elevation |
| Slide In | `animate-slide-in` | 0.5s | Panel/sidebar reveal |
| Progress Flow | `animate-progress-flow` | 1.5s | Progress bar fill |
| Pulse Soft | `animate-pulse-soft` | 4s ∞ | Subtle breathing effect |

### Motion Classes

| Class | Effect |
|-------|--------|
| `.reveal` | Scroll-triggered fade up (add `.visible` on intersect) |
| `.focused-fade` | Peripheral UI desaturates when content is in focus |
| `.micro-nudge` | Subtle lift on hover (card interaction) |
| `.film-strip` | Horizontal scroll snap container |

### Easing

- `ease-lyceum` — `cubic-bezier(0.22, 1, 0.36, 1)` — Smooth, scholarly motion

## Layout Patterns

### The Athenaeum Dashboard
Horizontal "film-strip" layout for course cards. Each card is tall and elegant with grain texture.

### The Workspace
Split-screen view:
- **Left: Focus** — Video/text on clean canvas (#EEEEEE)
- **Right: Marginalia** — Notes and curriculum on warm parchment (#D8C9A7)

### The Capstone
Full-bleed Foundation green wash with gold-leaf styling for completion celebrations.

## Icons

Using Lucide React. Import individually:

```tsx
import { BookOpen, GraduationCap, Play } from 'lucide-react'
```

Standard sizes:
- `w-4 h-4` — Inline with text, buttons
- `w-5 h-5` — Navigation, sidebar
- `w-6 h-6` — Feature sections
- `w-8 h-8` — Hero icons, empty states

## Responsive Breakpoints

| Breakpoint | Min Width | Usage |
|------------|-----------|-------|
| `sm:` | 640px | Mobile landscape |
| `md:` | 768px | Tablets |
| `lg:` | 1024px | Desktop |
| `xl:` | 1280px | Large desktop |

## Spacing

| Value | Usage |
|-------|-------|
| `p-4` / `gap-4` | Tight spacing (16px) |
| `p-6` / `gap-6` | Card padding (24px) |
| `p-8` / `gap-8` | Section padding (32px) |
| `py-20` / `py-24` | Major section vertical padding |
| `px-6` | Standard horizontal page padding |
