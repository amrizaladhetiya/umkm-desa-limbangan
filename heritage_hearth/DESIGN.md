---
name: Heritage Hearth
colors:
  surface: '#fef9ef'
  surface-dim: '#dedad0'
  surface-bright: '#fef9ef'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f3e9'
  surface-container: '#f2ede4'
  surface-container-high: '#ece8de'
  surface-container-highest: '#e7e2d8'
  on-surface: '#1d1c16'
  on-surface-variant: '#534345'
  inverse-surface: '#32302a'
  inverse-on-surface: '#f5f0e6'
  outline: '#857375'
  outline-variant: '#d8c1c3'
  surface-tint: '#8f4956'
  primary: '#2e000c'
  on-primary: '#ffffff'
  primary-container: '#4a1220'
  on-primary-container: '#c77784'
  inverse-primary: '#ffb2bd'
  secondary: '#6f5b3d'
  on-secondary: '#ffffff'
  secondary-container: '#fadfb8'
  on-secondary-container: '#756143'
  tertiary: '#27060f'
  on-tertiary: '#ffffff'
  tertiary-container: '#411a23'
  on-tertiary-container: '#b67f89'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9de'
  primary-fixed-dim: '#ffb2bd'
  on-primary-fixed: '#3b0615'
  on-primary-fixed-variant: '#72323f'
  secondary-fixed: '#fadfb8'
  secondary-fixed-dim: '#ddc39e'
  on-secondary-fixed: '#271903'
  on-secondary-fixed-variant: '#564428'
  tertiary-fixed: '#ffd9de'
  tertiary-fixed-dim: '#f4b6c1'
  on-tertiary-fixed: '#330f18'
  on-tertiary-fixed-variant: '#663a43'
  background: '#fef9ef'
  on-background: '#1d1c16'
  surface-variant: '#e7e2d8'
  heritage-maroon: '#4A1220'
  deep-earth: '#2B0912'
  warm-parchment: '#FFFAF0'
  golden-sand: '#F4D9B3'
  success-green: '#2D5A27'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  title-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-margin: 24px
  gutter: 20px
  section-gap: 80px
  card-padding: 16px
---

## Brand & Style
The design system is crafted for a community-centric UMKM (Small, Micro, and Medium Enterprises) catalog, emphasizing trust, local heritage, and digital empowerment. It evokes a warm, prestigious, yet accessible atmosphere.

The style is **Corporate / Modern** with a **Tactile** lean. It uses a refined palette inspired by natural landscapes and traditional textiles, paired with clean, information-dense card layouts. The visual narrative balances professional academic rigor (representing the KKN initiative) with the vibrant, organic nature of local village commerce. Whitespace is used strategically to ensure legibility and a premium feel, making local products appear as curated "exhibits" rather than mere listings.

## Colors
The palette is rooted in deep, earthy tones. The primary **Heritage Maroon** serves as the anchor for headers, primary buttons, and brand identity. **Deep Earth** is reserved for high-contrast text and dark-themed footer sections.

**Golden Sand** acts as the secondary accent, used for subtle backgrounds, secondary CTAs, and decorative elements that require a softer touch than the primary maroon. The background uses **Warm Parchment** instead of a pure white to maintain a softer, organic feel that reduces eye strain and reinforces the "village" aesthetic. A **Success Green** is introduced specifically for categories or availability status related to agriculture and nature-based products.

## Typography
This design system utilizes **Plus Jakarta Sans** across all levels to maintain a modern, friendly, and highly legible interface. The type scale is designed to handle hierarchical information typical of catalogs.

Large displays use tight letter spacing and heavy weights for impact, while body text maintains generous line heights for readability. The `label-caps` style is essential for category tags and metadata (like "Owner" or "Location"), providing a clear visual distinction from descriptive body copy. On mobile devices, headline sizes scale down to prevent excessive wrapping while maintaining their bold character.

## Layout & Spacing
The layout follows a **Fixed Grid** model for desktop, centered within a maximum width of 1280px to ensure the catalog content remains cohesive. It uses a 12-column system.

- **Desktop:** 24px margins, 20px gutters. Cards typically span 3 columns (4 per row).
- **Tablet:** 8-column grid with 16px margins. Cards span 4 columns (2 per row).
- **Mobile:** 4-column grid with 16px margins. Cards span all 4 columns (1 per row) for maximum visual impact of product imagery.

Vertical rhythm is strictly maintained using multiples of 8px, with large 80px gaps between major landing page sections to give the content room to breathe.

## Elevation & Depth
This design system uses **Tonal Layers** and **Low-Contrast Outlines** to define depth without relying on heavy shadows. 

Cards sit on the `warm-parchment` background with a subtle 1px border in a slightly darker tint of the background color. Surface elevation is achieved through color shifts: the main background is `warm-parchment`, while active containers or navigation bars may use `white`. A very soft, large-radius ambient shadow (4% opacity) is used only on hover states for interactive cards to provide tactile feedback, creating a "lift" effect.

## Shapes
The shape language is **Rounded**, reflecting the approachable and organic nature of a village community. 

A standard radius of 8px (`0.5rem`) is applied to all primary UI elements, including buttons and input fields. Product cards and large image containers use a `rounded-lg` value (16px) to create a softer, more inviting container for the imagery. This consistency in rounding helps unify disparate product photos into a cohesive catalog experience.

## Components
### Buttons
- **Primary:** Solid `heritage-maroon` with `white` text. Pill-shaped for high-level CTAs, or `rounded` for standard actions.
- **Secondary:** Ghost style with `heritage-maroon` border and text, or a solid `golden-sand` background for lower-priority actions.
- **Icon-Only:** Used for carousels; circular containers with `heritage-maroon` backgrounds.

### Cards
Catalog cards are the core component. They feature a top-aligned image with a fixed aspect ratio (4:3), followed by a content area containing a `label-caps` category, a `title-lg` product name, and `body-sm` price information. A small, subtle arrow icon in a circular light-gray container is positioned at the bottom right to signify the "View Detail" interaction.

### Chips & Tags
Used for location or product status. These are small, `rounded-sm` rectangles with a low-opacity background of the primary color and high-contrast text.

### Input Fields
Standardized with 8px rounding, using a 1px border in `golden-sand` that thickens and shifts to `heritage-maroon` upon focus. Labels always use the `label-caps` style for clarity.