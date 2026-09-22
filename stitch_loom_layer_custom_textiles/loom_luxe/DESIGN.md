---
name: Loom & Luxe
colors:
  surface: '#fbf9f4'
  surface-dim: '#dbdad5'
  surface-bright: '#fbf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ee'
  surface-container: '#f0eee9'
  surface-container-high: '#eae8e3'
  surface-container-highest: '#e4e2dd'
  on-surface: '#1b1c19'
  on-surface-variant: '#444748'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f1ec'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#181919'
  on-primary: '#ffffff'
  primary-container: '#2d2d2d'
  on-primary-container: '#959494'
  inverse-primary: '#c8c6c6'
  secondary: '#6b5c4c'
  on-secondary: '#ffffff'
  secondary-container: '#f4dfcb'
  on-secondary-container: '#716252'
  tertiary: '#0b1d04'
  on-tertiary: '#ffffff'
  tertiary-container: '#1f3216'
  on-tertiary-container: '#859b76'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e4e2e1'
  primary-fixed-dim: '#c8c6c6'
  on-primary-fixed: '#1b1c1c'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#f4dfcb'
  secondary-fixed-dim: '#d7c3b0'
  on-secondary-fixed: '#241a0e'
  on-secondary-fixed-variant: '#524436'
  tertiary-fixed: '#d2eac0'
  tertiary-fixed-dim: '#b6cea5'
  on-tertiary-fixed: '#0e2006'
  on-tertiary-fixed-variant: '#384c2d'
  background: '#fbf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e4e2dd'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  thread: 4px
  stitch: 8px
  weave: 16px
  fold: 24px
  layer: 48px
  bolt: 80px
---

## Brand & Style
The brand personality is rooted in "Quiet Luxury"—an intersection of heritage craftsmanship and modern lifestyle. It targets discerning homeowners and interior designers who value material integrity over trends. The UI must evoke a sense of calm, tactility, and timelessness.

The design system employs a **Minimalist / Editorial** style. It prioritizes expansive whitespace to allow high-fidelity product textures to breathe. Borrowing from high-end fashion publications, the interface uses strong typographic hierarchies and a restrained color palette to establish authority. The digital experience should feel as intentional and curated as a bespoke textile collection.

## Colors
The palette is inspired by natural pigments and raw fibers. 

*   **Primary (Charcoal):** Used for typography, iconography, and high-emphasis structural elements. It provides the "ink" on the page.
*   **Neutral (Cream):** The canvas. This off-white base eliminates the clinical feel of pure white, providing a warm, parchment-like background that complements textile photography.
*   **Accents (Sand, Sage, Terracotta):** These functional colors represent different material categories or states. They should be used sparingly for "Customization Studio" CTAs, badges, and active states to maintain a high-end, uncluttered aesthetic.

## Typography
The typographic system relies on a high-contrast pairing. **Playfair Display** brings an editorial, high-fashion authority to headers, reflecting the "Luxe" aspect of the brand. **Montserrat** provides a clean, functional counterpoint for body copy and navigation, ensuring modern legibility. 

Use `label-sm` for thread-count badges and technical specifications. Headlines should always use the primary charcoal color to maintain strong visual anchors against the cream background.

## Layout & Spacing
The layout uses a **Fixed Grid** model (12 columns on desktop, 4 columns on mobile) to ensure a controlled, gallery-like presentation. 

Spacing is named after the stages of textile production:
*   **Thread/Stitch:** For micro-adjustments and internal component padding (e.g., icon to text).
*   **Weave/Fold:** For standard element spacing and form field gaps.
*   **Layer/Bolt:** For section margins and generous whitespace between product categories.

Avoid crowding elements; the goal is to simulate the physical space of a high-end showroom.

## Elevation & Depth
Depth in this design system is achieved through **Tonal Layers** and **Ambient Shadows** rather than stark borders. Surfaces should feel soft and inviting.

*   **Product Cards:** Use a very diffused, low-opacity shadow (Color: Primary, Opacity: 4%, Blur: 20px) to make items appear as if they are resting on a soft fabric surface.
*   **Interactive Elements:** Hover states should utilize a slight upward shift (transform) and a deepening of the shadow, rather than color flashes.
*   **Overlays:** Use semi-transparent Sand (#D9C5B2) overlays on category tiles with 10% opacity to maintain legibility while allowing fabric textures to show through.

## Shapes
To mirror the softness of linens and cottons, the UI avoids harsh 90-degree angles. A consistent `rounded-md` (8px) is the standard for most components. Use `rounded-lg` (16px) for larger product cards and promotional hero areas to emphasize a "cushioned" look. Fabric swatches should always be rendered as circles or highly rounded squares to suggest organic shapes.

## Components
### Buttons
*   **Primary:** Solid Charcoal with white Montserrat text. 8px corner radius. 
*   **Secondary/Customization Studio:** Solid Sand (#D9C5B2) or Sage (#8DA47E). Use these specifically for high-value bespoke actions to differentiate from standard commerce.
*   **Ghost:** Charcoal outline (1px) with no fill. Used for secondary navigation or "View Details".

### Cards & Tiles
*   **Product Card:** Cream background, 8px radius, subtle ambient shadow. Headlines in Playfair Display.
*   **Category Tile:** Full-bleed imagery with a centered text overlay. Use a Charcoal scrim at 20% opacity for text clarity.

### Textile-Specific UI
*   **Fabric Swatches:** Circular selection chips with a 2px Charcoal border when active.
*   **Thread Count Badge:** Small `label-sm` text within a Soft Terracotta pill-shaped container, placed at the top-right of product images.
*   **Input Fields:** Bottom-border only or very light Sand-colored borders to keep the forms feeling light and non-intrusive.