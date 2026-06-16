---
name: Cyber-Minimalist Portfolio
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#d1fff5'
  on-tertiary: '#003731'
  tertiary-container: '#56f0da'
  on-tertiary-container: '#006b5f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#62fae3'
  tertiary-fixed-dim: '#3cddc7'
  on-tertiary-fixed: '#00201c'
  on-tertiary-fixed-variant: '#005047'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-xl:
    fontFamily: Montserrat
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 30px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style
This design system centers on the persona of a solo product developer who operates at the intersection of high-end engineering and futuristic aesthetics. The brand personality is precise, innovative, and unapologetically digital. It targets high-growth startups and tech-forward clients who value speed and technical mastery.

The visual style is a blend of **Futuristic Minimalism** and **Glassmorphism**. It utilizes a "Dark Mode First" approach to reduce eye strain and emphasize the vibrant accent colors. The interface feels like a high-end IDE or a spacecraft terminal: clean, data-dense but organized, and premium. Depth is created through light-refracting surfaces rather than traditional shadows, evoking a sense of looking through polished glass at a digital horizon.

## Colors
The palette is engineered for maximum contrast and focus.
- **Base:** The deep black (#0A0A0A) background provides an infinite canvas, making all other elements feel like they are floating in space.
- **Accent:** Electric Cyan (#00F0FF) is used sparingly for critical interactions, progress indicators, and "active" states. It should appear to glow against the dark backdrop.
- **Secondary/Tertiary:** Subdued teals and charcoal grays define structural boundaries without competing for attention.
- **Glass Effects:** Surfaces use white at extremely low opacities (3-8%) combined with a background blur to create the glassmorphism effect.

## Typography
The typography system prioritizes hierarchy and legibility. **Montserrat** is utilized for display and headline roles to convey strength and architectural stability. Its bold weights are essential for the high-contrast look.

**Inter** handles the heavy lifting for body text, providing a neutral, highly readable counterpoint to the aggressive headlines. For technical metadata, code snippets, or small labels, the monospaced character of **Geist** (or its sans variant) is used to reinforce the "developer" identity of the product. Use tight letter spacing for large headlines and generous tracking for labels.

## Layout & Spacing
The system uses a **Fixed Grid** approach for large screens to maintain a premium, editorial feel, transitioning to a fluid model for mobile.
- **Desktop:** 12-column grid with a 1280px max-width. Margins are generous (80px+) to allow the content to breathe.
- **Tablet:** 8-column grid with 48px margins.
- **Mobile:** 4-column grid with 20px margins.

Spacing follows an 8px base unit. Vertical rhythm is intentionally airy, using `xl` spacing between major sections to emphasize the minimalist "less is more" philosophy. Components within sections should use `md` or `lg` spacing to group related items clearly.

## Elevation & Depth
In this design system, depth is communicated through **translucency and borders** rather than shadows. 
- **Tier 1 (Background):** Solid #0A0A0A.
- **Tier 2 (Cards):** Semi-transparent background (3% white) with a 40px backdrop blur. 
- **Tier 3 (Modals/Overlays):** Semi-transparent background (8% white) with a 64px backdrop blur and a thin (1px) inner white border at 10% opacity to catch "light" at the edges.

Shadows, if used at all, should be "glows" rather than traditional drop shadows—using the Primary color (#00F0FF) with a large blur radius (30px+) and very low opacity (15%) to make active elements appear as if they are emitting light.

## Shapes
The shape language is precise and disciplined. Use **Soft (0.25rem)** roundedness for standard elements like inputs and small chips to maintain a technical, "sharp" feel without being aggressive. 

Cards and larger containers should scale up to `rounded-lg` (0.5rem) to soften the overall layout slightly and provide a modern, app-like appearance. Avoid fully circular "pill" shapes except for specific notification badges or status indicators; buttons should remain rectangular with small corner radii to preserve the architectural aesthetic.

## Components
- **Buttons:** 
  - *Primary:* Solid Cyan (#00F0FF) with black text. No shadow, but a subtle "outer glow" hover effect.
  - *Secondary:* Ghost style with a 1px Cyan border and Cyan text. On hover, fills with a 10% Cyan opacity.
- **Cards:** The signature component. Glassmorphism effect (blur + translucency) with a 1px border (#FFFFFF at 10% opacity). Project cards feature a large image with a gradient overlay that fades to the card background.
- **Chips/Badges:** Small, monospaced text using Geist. Background is a dark gray (#1A1A1A) with no border. Used for tech stack tags.
- **Inputs:** Darker than the background (#050505) with a 1px border that turns Cyan on focus. Text should be white.
- **Animations:** All page transitions should use a `y: 20` to `y: 0` slide-up combined with an opacity fade. Duration: 600ms, Easing: `[0.22, 1, 0.36, 1]` (expo-out).
- **Navigation:** A sticky header with a high backdrop blur (20px) to show content passing underneath, creating a sense of layered physical space.