---
name: Civic Ivory
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#3d4947'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#6d7a77'
  outline-variant: '#bcc9c6'
  surface-tint: '#006a61'
  primary: '#00685f'
  on-primary: '#ffffff'
  primary-container: '#008378'
  on-primary-container: '#f4fffc'
  inverse-primary: '#6bd8cb'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#a33900'
  on-tertiary: '#ffffff'
  tertiary-container: '#cc4900'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#89f5e7'
  primary-fixed-dim: '#6bd8cb'
  on-primary-fixed: '#00201d'
  on-primary-fixed-variant: '#005049'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#ffdbce'
  tertiary-fixed-dim: '#ffb599'
  on-tertiary-fixed: '#370e00'
  on-tertiary-fixed-variant: '#7f2b00'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  display-lg:
    fontFamily: Noto Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Noto Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Noto Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Noto Sans
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: 0em
  headline-md:
    fontFamily: Noto Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Noto Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  title-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  gutter-lg: 2rem
  margin: 1.5rem
  margin-sm: 1rem
  margin-lg: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system establishes an authoritative yet deeply approachable civic-tech identity tailored for Indian citizens traversing complex public services. The aesthetic balances institutional trust with the agile clarity of modern interface design, departing from archaic bureaucratic portals in favor of a warm, human-centered civic gateway.

### Brand Personality & Emotional Core
- **Trustworthy & Authoritative:** Instills immediate confidence through measured structure, rigorous contrast, and deliberate alignment.
- **Dignified & Welcoming:** Avoids cold clinical interfaces by utilizing warm organic backdrops and hospitable pacing.
- **Empowering & Transparent:** Demystifies legal, administrative, and governmental processes through clear hierarchy and legibility.

### Design Movement: Modern Civic Humanism
The interface blends structured institutional modernism with tactile warmth:
- High contrast, intentional typography built for cross-script equity across Devanagari, Kannada, and Latin scripts.
- Pure white surface planes suspended above warm ivory canvases.
- Restrained, purposeful chromatic cues: authoritative deep teals acting as primary navigational paths, paired with warm saffron accents reserved strictly for urgent notices, critical statuses, and civic action triggers.

## Colors

The color palette centers on high legibility, deep contrast, and cultural resonance without falling into cliché.

### Palette Architecture
- **Canvas Base:** Soft warm ivory (`#FBF9F5`) and secondary tonal base (`#F4EFEB`), eliminating harsh blue-light glare and fostering an inviting reading atmosphere.
- **Surfaces:** Pure crisp white (`#FFFFFF`) for structured interactive elements, cards, and modal containers.
- **Primary (Teal / Emerald):** `#0D9488` (interactive default), `#0F766E` (hover/active state), and `#115E59` (deep anchor for key actions). Evokes growth, service, and balance.
- **Typography & Dark Neutrals:** Deep slate navy (`#0F172A`) for primary headings; `#1E293B` for body copy and high-density content. Subdued metadata utilizes `#64748B`.
- **Tertiary Accent (Saffron Warmth):** `#EA580C` with a vivid fallback `#F97316`, dedicated solely to verified badges, action highlights, statutory alerts, and active language pill states.
- **Borders & Dividers:** Subtle, structural strokes (`#E2E8F0` and `#E5E7EB`) maintaining distinct boundary integrity across varied display qualities.

## Typography

The type system guarantees equal baseline rhythm and visual presence across English, Hindi (Devanagari), and Kannada scripts.

### Font Family Strategy
- **Headlines & Multi-Script Anchors:** Noto Sans acts as the foundational structural font, seamlessly pairing with Noto Sans Devanagari and Noto Sans Kannada. This ensures visual weight parity when toggling between vernacular translations.
- **Body & Data Inputs:** Inter is paired for English operational UI, with automated fallback cascades to localized Noto Sans variants when rendering Hindi or Kannada text strings.

### Cross-Script Typography Rules
- **Line Heights:** Because complex conjuncts and vowel modifiers (matras in Devanagari and ottulu in Kannada) require extra vertical clearance, line-height multipliers must remain no less than 1.45x for headings and 1.55x for body text.
- **Font Weight Equalization:** Complex scripts perceive heavier at bolder weights. When rendering Kannada or Devanagari text in labels, maintain standard `500` or `600` weight rather than extreme bold styles (`700`+) to preserve internal counter-shapes.

## Layout & Spacing

The layout is structured around an 8-point base unit within a 12-column responsive grid on desktop and a continuous fluid layout for mobile devices.

### Breakpoints & Fluid Grid
- **Mobile (< 640px):** 4-column fluid system. Lateral margin: `margin-sm` (`1rem`). Inter-column gutter: `gutter-sm` (`1rem`). Touch targets enforce a minimum 48px hit area.
- **Tablet (640px – 1024px):** 8-column layout. Margin: `margin` (`1.5rem`). Gutter: `gutter` (`1.5rem`).
- **Desktop (1024px+):** 12-column structured layout. Max canvas width: 1280px centered. Margin: `margin-lg` (`3rem`). Gutter: `gutter-lg` (`2rem`).

### Content Rhythms
- Strict spacing scales dictate vertical density: related contextual metadata utilizes `space-xs` and `space-sm`, component internal pads rely on `space-md` or `space-lg`, while primary thematic sections separate via `space-xl`.

## Elevation & Depth

Visual hierarchy uses a surface-stacking model combining tonal warmth, low-contrast boundaries, and soft ambient shadows. Pure white interactive surfaces rest elevated above the ivory canvas.

### Elevation Hierarchy
- **Base Canvas (Level 0):** `#FBF9F5` (Primary canvas background). Completely flat.
- **Card & Tile Surface (Level 1):** `#FFFFFF` surface accompanied by a hairline outline (`1px solid #E2E8F0`) and an ambient shadow: `0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.04)`.
- **Interactive Elevated / Hovered (Level 2):** Applied to active cards, dropdown containers, and utility floating menus: `0 4px 6px -1px rgba(15, 23, 42, 0.06), 0 2px 4px -2px rgba(15, 23, 42, 0.04)`.
- **Overlay & Modal Dialogs (Level 3):** Reserved for statutory AI interaction modals and document previewers: `0 20px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04)` over a semi-transparent scrim (`#0F172A` at 35% opacity).

## Shapes

The design system adopts a balanced rounded geometry (Level 2), projecting approachable structure without excessive softness.

### Geometry Specifications
- **Standard UI Elements (Buttons, Inputs, Badges):** `rounded` (0.5rem / 8px). Creates clear boundaries for multi-script typography.
- **Containers & Surfaces (Cards, Service Panels):** `rounded-lg` (1rem / 16px). Softens large surface areas against the ivory backdrop.
- **Modals & Drawers:** `rounded-xl` (1.5rem / 24px) for desktop overlays; mobile sheets employ `rounded-xl` solely on top corners.
- **Language Pickers & Status Badges:** Fully rounded pill shapes (`9999px`) are allowed strictly for contextual indicators, language selectors, and status chips.

## Components

### Buttons
- **Primary:** Background `#0D9488`, text `#FFFFFF`, font weight `600`, height 48px, horizontal padding `space-lg`. Hover: `#0F766E`. Focus: 2px ring `#0D9488` offset by 2px `#FBF9F5`.
- **Secondary:** Background `#FFFFFF`, border `1px solid #E2E8F0`, text `#0F172A`. Hover: `#F8FAFC` with border `#CBD5E1`.
- **Action/Civic Trigger:** Background `#EA580C`, text `#FFFFFF`. Reserved strictly for direct submissions and critical statutory steps.

### Chips & Language Toggles
- **Language Switcher Pill:** White background, border `1px solid #E2E8F0`, text `#1E293B`. Selected state: `#115E59` background with white text, or subtle saffron indicator dot (`#EA580C`) denoting active localization. Height 36px, `rounded-full`.
- **Filter Chips:** Height 32px, `space-sm` horizontal padding, border radius 8px. Inactive: `#F4EFEB`, text `#64748B`. Active: `#0D9488` with `#FFFFFF` text.

### Form Inputs & Search
- **Input Containers:** Height 48px, pure white surface (`#FFFFFF`), border `1.5px solid #E2E8F0`, text `#0F172A`, radius 8px, padding `space-md`.
- **Focus State:** Border `#0D9488`, subtle teal glow `0 0 0 3px rgba(13, 148, 136, 0.15)`.
- **Localized Placeholder:** Displayed in `#94A3B8` with explicit multi-script prompts (e.g., "Search schemes / योजनाएं खोजें / ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ").

### Checkboxes & Radio Controls
- **Checkboxes:** 20x20px, radius 4px, border `1.5px solid #CBD5E1`. Checked state: background `#0D9488`, white tick icon.
- **Radio Buttons:** 20x20px circle, border `1.5px solid #CBD5E1`. Selected state: border `#0D9488` with an internal 10px `#0D9488` dot.

### Cards & Service Nodes
- **Surface:** `#FFFFFF`, radius 16px, padding `space-lg`, border `1px solid #E2E8F0`, Level 1 elevation.
- **Header Structure:** Top row reserves space for scheme category, statutory department badge, and verified tick mark (`#EA580C` accent or `#0D9488`).
- **Footer Section:** Clear eligibility summary separated by a hairline divider (`#F1F5F9`) with prominent bilingual action links.

### Vernacular AI Chat Assistant Drawer
- Anchored conversational surface using `#FFFFFF` with Level 3 elevation.
- Chat bubbles for citizen inquiries: `#F4EFEB` with navy text.
- AI Assistant recommendations: `#F0FDFA` background, `#115E59` body copy, bounded by a delicate `#CCFBF1` border. Includes multi-script voice input buttons in primary teal.