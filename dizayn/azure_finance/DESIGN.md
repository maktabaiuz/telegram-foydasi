---
name: Azure Finance
colors:
  surface: '#f8f9fd'
  surface-dim: '#d9dade'
  surface-bright: '#f8f9fd'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3f7'
  surface-container: '#edeef2'
  surface-container-high: '#e7e8ec'
  surface-container-highest: '#e1e2e6'
  on-surface: '#191c1f'
  on-surface-variant: '#3e4850'
  inverse-surface: '#2e3134'
  inverse-on-surface: '#eff1f5'
  outline: '#6f7881'
  outline-variant: '#bec8d1'
  surface-tint: '#00658f'
  primary: '#00658f'
  on-primary: '#ffffff'
  primary-container: '#24a1de'
  on-primary-container: '#00344c'
  inverse-primary: '#86cfff'
  secondary: '#585f66'
  on-secondary: '#ffffff'
  secondary-container: '#dce3eb'
  on-secondary-container: '#5e656c'
  tertiary: '#855400'
  on-tertiary: '#ffffff'
  tertiary-container: '#d18812'
  on-tertiary-container: '#462a00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c8e6ff'
  primary-fixed-dim: '#86cfff'
  on-primary-fixed: '#001e2e'
  on-primary-fixed-variant: '#004c6d'
  secondary-fixed: '#dce3eb'
  secondary-fixed-dim: '#c0c7cf'
  on-secondary-fixed: '#151c22'
  on-secondary-fixed-variant: '#40484e'
  tertiary-fixed: '#ffddb7'
  tertiary-fixed-dim: '#ffb95d'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f8f9fd'
  on-background: '#191c1f'
  surface-variant: '#e1e2e6'
typography:
  display-currency:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -1px
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.5px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-padding: 20px
  stack-gap-sm: 8px
  stack-gap-md: 16px
  stack-gap-lg: 24px
  page-margin: 16px
---

## Brand & Style
The design system is engineered for a high-trust, high-velocity fintech experience within the Telegram ecosystem. The brand personality is dependable yet accessible, mirroring the seamless utility of native iOS interfaces. It targets a modern, tech-savvy audience in the Uzbek market, prioritizing clarity, speed, and financial transparency.

The visual style is **Corporate / Modern** with a strong emphasis on **Minimalism**. It utilizes a "Layered Surface" approach where the interface feels physical and organized through the use of soft backgrounds and elevated white containers. The emotional response should be one of security and "lightness"—removing the cognitive load often associated with complex financial transactions.

## Colors
This design system operates exclusively in a **Light Mode** to maintain a clean, high-contrast environment essential for financial legibility.

- **Primary (Telegram Blue):** Used for high-emphasis actions, primary buttons, and active states.
- **Secondary (Pale Blue):** A desaturated, light version of the primary blue used for secondary button backgrounds to keep the UI "airy."
- **Accent (Fresh Green):** Reserved strictly for positive financial data, success states, and balance increments.
- **Background (Soft Grey):** The base canvas (#F2F3F7) which provides enough contrast for white cards to pop.
- **Stars (Gold):** Specifically for Telegram Star integrations and premium rewards.

## Typography
The typography utilizes **Inter** (as a high-performance web alternative to SF Pro) with a focus on numeric clarity. 

- **Currency Display:** Use the `display-currency` token for main balances. These should always be bold and slightly tracked-in for a "heavy" financial feel.
- **Headings:** Headings use semi-bold and bold weights with tighter line-spacing to create a compact, structured look.
- **Semantic Scaling:** On mobile devices, use `headline-lg-mobile` to ensure titles do not wrap awkwardly while maintaining their visual weight.
- **Readability:** All body text should maintain a minimum size of 15px to ensure accessibility within the Telegram webview environment.

## Layout & Spacing
The layout follows a **Fluid Grid** model optimized for the narrow aspect ratios of Telegram Mini Apps. 

- **Safe Zones:** A standard `page-margin` of 16px is applied to the left and right of the viewport.
- **The Card Model:** Content is grouped into white "Physical Cards." These cards should have internal `container-padding` of 20px to ensure data doesn't feel cramped.
- **Vertical Rhythm:** Use a 4px-based scaling system. Elements within a group use `stack-gap-sm` (8px), while distinct sections use `stack-gap-lg` (24px).
- **Mobile Reflow:** Since the app lives within a drawer or full-screen webview, layouts must be vertically fluid, ensuring the primary action (e.g., "Transfer") is always pinned or easily reachable.

## Elevation & Depth
This design system uses **Tonal Layers** combined with **Ambient Shadows** to create a sense of hierarchy.

- **Level 0 (Background):** The `#F2F3F7` surface. This is the lowest point of the UI.
- **Level 1 (Cards):** Solid white (`#FFFFFF`) surfaces. These use a very soft, diffused shadow: `0px 4px 12px rgba(0, 0, 0, 0.05)`. The shadow should be barely perceptible, serving only to separate the card from the grey background.
- **Level 2 (Modals/Popovers):** Higher elevation with a more pronounced shadow: `0px 8px 24px rgba(0, 0, 0, 0.12)`.
- **Interactions:** Buttons do not use shadows; they rely on solid color fills to indicate tap-targets, maintaining a modern, flat-plus aesthetic.

## Shapes
The shape language is "Squircle-adjacent," leaning into the friendly, rounded aesthetic of iOS.

- **Core Radius:** The standard corner radius for primary cards is **20px** (`rounded-xl` in this system).
- **Buttons:** Buttons use a `12px` to `16px` radius to feel substantial and clickable.
- **Inputs:** Text fields follow the button radius for visual consistency.
- **Icons:** Icons should be contained within rounded-square enclosures or circular backdrops when used in lists.

## Components
- **Buttons:** 
  - *Primary:* Bright Blue background, White text, Bold weight.
  - *Secondary:* Light Blue background (#F0F7FF), Bright Blue text (#24A1DE).
- **Cards:** White background, 20px border radius, 20px padding. Use for grouping transactions, balance overviews, and menu sections.
- **Inputs:** Background should be a slightly darker grey than the page background (#E8E9ED) or white with a thin 1px border (#E8E9ED). Never use pure black borders.
- **Currency Inputs:** Large font size (24px+) with a fixed currency suffix (e.g., "UZS").
- **Lists:** Transaction items should feature a circular icon (40x40px) on the left, a bold title, a secondary timestamp label, and the amount on the far right (Green for "+" and Black for "-").
- **Chips/Status:** Small pill-shaped containers with 12px horizontal padding. Use Green for "Completed," Yellow for "Pending," and Red for "Failed."
- **Progress Bars:** Use the Primary Blue for the fill and a 10% opacity version of the same blue for the track.