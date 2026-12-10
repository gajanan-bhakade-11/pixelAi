---
name: "PixelAI — Precision Studio"
description: "Minimal, high-contrast light-mode SaaS design system for PixelAI with crisp white/off-white surfaces, dark charcoal typography, and restrained violet accents."
---

## Overview

PixelAI is a modern AI image editing SaaS built for speed, clarity, and everyday precision. The visual language pairs clean white and neutral off-white surfaces with dark charcoal typography and restrained violet accents, creating an uncluttered studio environment where the user's photographs remain the focal point. Every surface relies on crisp 1px borders, soft ambient shadows, and generous whitespace rather than decorative gradients, neon glows, or glassmorphism.

## Colors

The palette is anchored on neutral alabaster and pure white canvases so edited images are judged against accurate, un-tinted backgrounds. A deep electric violet (`#5B21B6` / `#6D28D9`) serves as the single brand accent for primary actions, active tool states, and credit highlights.

- **Primary:** Deep violet reserved for primary CTAs, active navigation indicators, and interactive focus rings.
- **Surfaces:** Pure white (`#FFFFFF`) for cards and canvases, paired with cool off-white (`#F8FAFC` and `#F1F5F9`) for app shells and secondary panels.
- **Typography:** Dark charcoal (`#111827`) for headings and primary copy, slate (`#4B5563`) for secondary labels and metadata.
- **Semantic Status:** Emerald green (`#047857`) for successful processing and credit top-ups, amber (`#B45309`) for low-credit warnings, and crimson (`#DC2626`) for errors and destructive actions.

```yaml
colors:
  success: "#047857"
  on-success: "#FFFFFF"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FFFBEB"
  on-warning-container: "#92400E"
  light:
    primary: "#5B21B6"
    on-primary: "#FFFFFF"
    primary-container: "#EDE9FE"
    on-primary-container: "#4C1D95"
    secondary: "#475569"
    on-secondary: "#FFFFFF"
    secondary-container: "#F1F5F9"
    on-secondary-container: "#1E293B"
    tertiary: "#6D28D9"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#F5F3FF"
    on-tertiary-container: "#5B21B6"
    error: "#DC2626"
    on-error: "#FFFFFF"
    error-container: "#FEF2F2"
    on-error-container: "#991B1B"
    background: "#F8FAFC"
    on-background: "#111827"
    surface: "#FFFFFF"
    surface-dim: "#F1F5F9"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8FAFC"
    surface-container: "#F1F5F9"
    surface-container-high: "#E2E8F0"
    surface-container-highest: "#CBD5E1"
    on-surface: "#111827"
    surface-variant: "#F1F5F9"
    on-surface-variant: "#4B5563"
    outline: "#9CA3AF"
    outline-variant: "#E5E7EB"
    inverse-surface: "#111827"
    inverse-on-surface: "#F9FAFB"
    inverse-primary: "#C4B5FD"
    shadow: "#0F172A"
    scrim: "#0F172A"
  dark:
    primary: "#C4B5FD"
    on-primary: "#2E1065"
    primary-container: "#5B21B6"
    on-primary-container: "#EDE9FE"
    secondary: "#CBD5E1"
    on-secondary: "#1E293B"
    secondary-container: "#334155"
    on-secondary-container: "#F1F5F9"
    tertiary: "#DDD6FE"
    on-tertiary: "#3B0764"
    tertiary-container: "#4C1D95"
    on-tertiary-container: "#EDE9FE"
    error: "#FCA5A5"
    on-error: "#7F1D1D"
    error-container: "#991B1B"
    on-error-container: "#FEE2E2"
    background: "#0F172A"
    on-background: "#F8FAFC"
    surface: "#1E293B"
    surface-dim: "#0F172A"
    surface-bright: "#334155"
    surface-container-lowest: "#0B1120"
    surface-container-low: "#1E293B"
    surface-container: "#263348"
    surface-container-high: "#334155"
    surface-container-highest: "#475569"
    on-surface: "#F8FAFC"
    surface-variant: "#334155"
    on-surface-variant: "#CBD5E1"
    outline: "#64748B"
    outline-variant: "#334155"
    inverse-surface: "#F8FAFC"
    inverse-on-surface: "#111827"
    inverse-primary: "#6D28D9"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A clean dual-sans hierarchy built on **Plus Jakarta Sans** for display and section headings, **Inter** for UI controls, body copy, and form inputs, and **JetBrains Mono** for file dimensions, compression percentages, credit balances, and timestamps. All numeric readouts use tabular figures.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.7px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The marketing landing page uses a centered 12-column grid capped at `1200px` with generous vertical breathing room (`64px`–`96px` between major sections). The authenticated application shell (Dashboard, Editor, Buy Credits) uses a persistent `240px` left sidebar on desktop (collapsing into a slide-over drawer on tablet/mobile) paired with a fluid workspace area. A strict `4px`/`8px` spacing scale governs all padding and gaps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established primarily through **surface contrast and subtle 1px hairline borders** (`outline-variant: #E5E7EB`) rather than heavy drop shadows. Interactive cards and floating modals use a soft, diffused ambient shadow (`0 4px 16px -4px rgba(15, 23, 42, 0.06)`) to lift cleanly off the off-white background. Backdrop blur and glassmorphism are explicitly avoided so image previews remain crisp and color-accurate.

## Shapes

Corners are softly rounded to feel approachable yet precise: `8px` for buttons, inputs, and sidebar nav items; `12px` for tool cards, metric cards, and editor panels; `16px` for modals and pricing cards; and `9999px` (pill) for status badges, credit pills, and toggle switches.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and immediate. Hover states, button presses, and slider adjustments respond within `120ms` using an ease-out curve. Modals, drawers, and toast notifications enter in `200ms` with smooth deceleration. Nothing loops or animates purely for decoration.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clear, helpful, and direct. No marketing hype ("Reimagine", "Revolutionize") or technical jargon.
- **Capitalisation:** Sentence case for body copy, alerts, and descriptions; title case for primary navigation items, tool names, and button labels.
- **Action labels:** Verb-first, outcome-specific labels (`Remove Background`, `Compress Image`, `Buy 150 Credits`, `Download PNG`).
- **Numbers & currency:** Indian Rupee (`₹99`, `₹199`, `₹499`) for pricing; exact credit counts (`50 credits`, `2 credits`); file sizes in `KB` or `MB` (`2.4 MB → 380 KB`); all rendered with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
