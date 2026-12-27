---
name: RELYQON
description: Architectural nightfall for a technology-services homepage.
colors:
  brand-red: "#e52f2c"
  focus-red: "#f33a36"
  ink: "#0a0a0a"
  surface: "#111111"
  paper: "#f2eadc"
  muted: "#b6b0a7"
  hairline: "rgba(242, 234, 220, 0.18)"
typography:
  display:
    fontFamily: 'Bahnschrift, "Segoe UI", sans-serif'
    fontSize: "clamp(3.7rem, 8.4vw, 6rem)"
    fontWeight: 750
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  headline:
    fontFamily: 'Bahnschrift, "Segoe UI", sans-serif'
    fontSize: "clamp(2.7rem, 5.5vw, 5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  body:
    fontFamily: 'Bahnschrift, "Segoe UI", sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: 'Bahnschrift, "Segoe UI", sans-serif'
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.06em"
rounded:
  glass-lg: "28px"
  glass-md: "20px"
  pill: "999px"
components:
  button-primary:
    backgroundColor: "{colors.brand-red}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "0 1.3rem"
    height: "52px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 1.3rem"
    height: "52px"
  service-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.paper}"
    rounded: "{rounded.glass-lg}"
    padding: "1.5rem"
---

# Design System: RELYQON

## Overview

**Creative North Star: "Architectural Nightfall"**

The homepage carries the supplied dusk architecture into a restrained dark interface. Near-black fields, warm cream lettering, precise rules, and a single red signal let the building image and RELYQON mark do the identifying. The visual character is structural and direct rather than glossy or ornamental.

The page moves from a full-bleed architectural opening into editorial explanations, a service index, and a direct contact form. Density changes between image, open text, and framed service areas; sharp geometry and a quiet surface palette keep those changes in one system.

**Key Characteristics:**
- Dusk architecture as the principal photographic material.
- Warm cream on near-black for readable hierarchy.
- Brand red reserved for actions, mark details, and selective emphasis.
- Square-edged controls, hairline rules, and generous section spacing.

## Colors

Near-black surfaces and warm cream carry most of the page; RELYQON red marks the action and selected emphasis.

### Primary
- **RELYQON Red**: Primary calls to action, mark detail, and the highlighted hero word.
- **Signal Red**: Keyboard focus and small emphasis states.

### Neutral
- **Night Ink**: The page canvas and darkest photographic overlays.
- **Graphite Surface**: Service panels and dialog surfaces.
- **Warm Cream**: Display and primary body text.
- **Stone Text**: Secondary copy and supporting descriptions.
- **Cream Hairline**: Thin dividers, card structure, and understated outlines.

### Named Rules
**The Single Signal Rule.** Keep the red accent deliberate: use it to identify an action, the brand mark, or a short emphasis—not to paint whole sections.

## Typography

**Display Font:** Bahnschrift, with Segoe UI and sans-serif fallbacks  
**Body Font:** Bahnschrift, with Segoe UI and sans-serif fallbacks  
**Label/Mono Font:** No separate mono face; tracked sans-serif labels are used.

**Character:** A compact, engineered sans-serif voice connects the display scale to navigation and form labels. Weight and size establish hierarchy; the cream/red contrast carries emphasis.

### Hierarchy
- **Display** (750, `clamp(3.7rem, 8.4vw, 6rem)`, `0.94` line-height): Hero statement.
- **Headline** (700, `clamp(2.7rem, 5.5vw, 5rem)`, `1.02` line-height): Section headings.
- **Title** (600, `clamp(1.4rem, 2vw, 1.8rem)`, `1.15` line-height): Service names and card titles.
- **Body** (400, `1rem`, `1.6` line-height): Long-form copy stays within roughly 65–75 characters per line at desktop widths.
- **Label** (700, `0.75rem`, `0.06em` letter-spacing): Compact navigation and form labels; selected wayfinding labels are uppercase and more widely tracked.

### Named Rules
**The One Voice Rule.** Use the same sans-serif family across display, body, and labels; change scale, weight, and tracking rather than introducing a decorative second face.

## Layout

The page uses a centered 1240px content frame with fluid side gutters. The desktop service index spans six tracks, allowing three cards across the first row and one centered below. At 800px it becomes a two-column grid; at 520px the cards and form become single-column. About cards likewise change from three columns to a vertical list. Section spacing grows with viewport width, while the hero keeps its image and message legible through layered dark overlays and a left-aligned content block.

## Elevation & Depth

Depth is mostly tonal: near-black page canvas, slightly lifted graphite service panels, and the photographic hero beneath restrained overlays. A soft, offset shadow is reserved for the modal dialog; cards stay flat at rest and rely on hairline borders and state changes.

### Named Rules
**The Surface-First Rule.** Use color fields, photographic light, and borders to separate content; do not add ambient shadows to ordinary cards.

## Shapes

The interface uses liquid glass surfaces with generously rounded cards and fields, pill-shaped controls, and a 28px modal radius. Thin highlights and soft insets provide edge light without brightening the overall charcoal palette. The logo remains the supplied angular mark rather than a rounded substitute.

## Components

### Buttons
- **Shape:** Pill-shaped (`999px`).
- **Primary:** Solid RELYQON red, warm-white text, 52px minimum height, and a rightward arrow.
- **Hover / Focus:** Slight upward movement on hover; clear red focus outline for keyboard navigation.
- **Secondary:** Transparent fill with a cream outline; becomes brighter on hover.

### Cards / Containers
- **Corner Style:** Large glass radius (`28px`).
- **Background:** Graphite service panels against a dark section field.
- **Shadow Strategy:** Flat at rest; hover shifts the surface slightly and accents the directional arrow.
- **Border:** Thin cream rules define the service grid and About row divisions.
- **Internal Padding:** 24px for service cards.

### Inputs / Fields
- **Style:** Dark translucent fill, cream text, rounded 14px corners, a fine neutral stroke, inset depth, and soft edge light.
- **Focus:** Red border plus the shared high-contrast focus outline.
- **Error / Disabled:** Native browser validation for required name, email, and message fields.

### Navigation

The desktop header uses a restrained wordmark, tracked text links, and an outlined contact action. Below 800px it switches to a labeled menu button and stacked links; the button exposes its expanded state and closes the menu after navigation.

### Detail Dialog

Service and About details open in a native modal dialog with a labeled heading, close control, backdrop, and contact action. Native dialog behavior supplies focus containment and Escape handling.

## Do's and Don'ts

### Do:
- **Do** keep the supplied dusk headquarters image as the primary photographic element.
- **Do** preserve the transparent cream/red mark and its source geometry.
- **Do** use the red accent for meaningful emphasis and interactive states.
- **Do** keep keyboard focus visible on links, buttons, and fields.
- **Do** reflow the service grid and form at the established responsive breakpoints.

### Don't:
- **Don't** flatten the established glass hierarchy into opaque, rigid boxes.
- **Don't** add ambient shadows to ordinary page surfaces.
- **Don't** replace the architectural image with a generic gradient or stock-like texture.
- **Don't** use the red accent as a large background field.
