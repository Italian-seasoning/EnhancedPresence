---
name: EnhancedPresence
description: Compact, system-sans controls for a Discord presence companion.
colors:
  blue: "#0a70db"
  focus-blue: "#5aabff"
  dark-surface: "#25262a"
  dark-field: "#303136"
  dark-hover: "#3b3d43"
  dark-text: "#f3f4f7"
  dark-muted: "#b7bac4"
  dark-line: "#474950"
  light-surface: "#f9f9fb"
  light-field: "#ececf0"
  light-hover: "#dedfe5"
  light-text: "#202127"
  light-muted: "#5d616c"
  light-line: "#cccdd4"
typography:
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.25
rounded:
  control: "6px"
  field: "8px"
  button: "10px"
  card: "12px"
  panel: "14px"
spacing:
  xxs: "2px"
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    height: "34px"
    padding: "7px 11px"
  button-secondary:
    backgroundColor: "{colors.dark-field}"
    textColor: "{colors.dark-text}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    height: "34px"
    padding: "7px 11px"
  input:
    backgroundColor: "{colors.dark-field}"
    textColor: "{colors.dark-text}"
    typography: "{typography.body}"
    rounded: "11px"
    padding: "10px 12px"
  tab:
    backgroundColor: "{colors.dark-hover}"
    textColor: "{colors.dark-text}"
    typography: "{typography.label}"
    rounded: "{rounded.field}"
    height: "49px"
    padding: "6px 1px"
  status-card:
    backgroundColor: "{colors.dark-field}"
    textColor: "{colors.dark-text}"
    rounded: "{rounded.card}"
    padding: "12px"
  toggle:
    backgroundColor: "{colors.blue}"
    rounded: "20px"
    size: "32px × 20px"
---

# Design System: EnhancedPresence

## Overview

**Creative North Star: “The Pocket Control Deck”**

EnhancedPresence is a compact local utility that lives beside Discord’s composer. Its visual language uses system sans typography, quiet grouped surfaces, small line icons, and blue state cues so controls read quickly and return attention to chat. The plugin follows the selected Discord light or dark theme while keeping its own controls legible and consistent.

The anchored popover and the settings manager share the same palette and control language, but serve different densities: quick music and tool access in the popover, app visibility and sharing preferences in settings. The panel is a focused surface over the conversation; the surrounding Discord interface remains under its existing theme.

**Key Characteristics:**
- Compact system-sans hierarchy with plain, short labels.
- Theme-aware neutral surfaces and blue active states.
- Grouped controls with restrained borders and rounded corners.
- Lightweight, inline SVG line symbols.

## Colors

The palette adapts between charcoal and cool near-white neutrals; blue marks selection, primary actions, and keyboard focus.

### Primary
- **Utility Blue**: The blue token marks selected tabs, primary actions, and checked switches. Focus uses a brighter blue outline for keyboard visibility.

### Neutral
- **Charcoal Surface**: The dark theme’s panel base, with progressively lighter field and hover surfaces for grouping and interaction.
- **Soft White Text**: High-contrast primary copy on dark surfaces; supporting copy and dividers use muted gray values.
- **Cool Light Surface**: The light theme’s panel base, with gray fields, hover states, text, muted copy, and dividers.

**The Theme Pair Rule.** Keep text, fields, hover fills, and dividers on the active Discord theme’s neutral set; use blue for interactive emphasis.

## Typography

**Display Font:** None; the interface has no display role.
**Body Font:** System UI (`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, sans-serif).
**Label/Mono Font:** Control labels use the system stack with SF Pro Text first in the popover button declaration; no distinct mono role is established.

**Character:** Small, direct system typography keeps the tool dense without making labels ornamental. Most copy ranges from 10–14px; section headings step to 16px and music track titles to 15px.

### Hierarchy
- **Title** (650, 14px): Compact panel and status headings.
- **Body** (400, 13px, 1.45 line-height): Default settings and explanatory copy.
- **Label** (600–620, 12px, 1.25 line-height): Button text and field labels.
- **Supporting** (400, 10–12px): Tab captions, hints, metadata, and timestamps.

**The System Voice Rule.** Use the system sans stack throughout; keep labels sentence case and concise.

## Layout

The composer popover is capped at 440px wide and uses a fixed header, six equal tool tabs, and a scrollable content region. Its content inset is 16px, with compact 8–12px control gaps and 12–16px section spacing. The music player aligns 64px artwork with track text, then spans the panel with progress and transport controls. At narrow widths the tab grid becomes three columns at 390px; the panel itself shrinks to the viewport with 12px side clearance. Settings group a status row above three segmented sections: Apps, Sharing, and Task status. Long app lists scroll within their own bounded region.

## Elevation & Depth

The anchored popover uses one soft shadow to separate it from chat. Within the panel, fields, selected controls, and grouped rows rely on tonal surface changes and fine borders rather than stacked shadows. Reduced-motion preferences remove control transitions.

**The Single Lift Rule.** Reserve elevation for the popover boundary; distinguish internal groups with surface tone and borders.

## Shapes

Corners are gently rounded and scale with component size: compact control corners give way to larger grouped cards and the popover shell. Fields and list containers retain thin borders; selected navigation uses a filled hover-tone surface. Toggles are pill-shaped with circular thumbs, while music transport controls are circular.

## Components

### Buttons
- **Primary:** Blue fill, white text, 34px minimum height, and 7px × 11px padding in the popover; settings actions use the same blue emphasis.
- **Secondary / muted:** Field or transparent fill with a fine divider-colored border; hover moves to the theme’s hover surface.
- **Focus / disabled:** A 2px blue focus outline with 2px offset; disabled buttons reduce opacity and lose the pointer cursor.

### Chips
- **Filters and visibility:** Compact neutral buttons wrap as needed; the selected option fills blue with white text.

### Cards / Containers
- **Popover:** Theme surface with a single soft shadow and 14px corners.
- **Grouped status and editor areas:** Neutral field fills or thin borders, 10–12px corners, and 12px internal padding.

### Inputs / Fields
- Theme field fill, text-colored content, thin divider border, and gently rounded corners. Search and text fields use 10px × 12px padding in the popover and 8px × 10px in settings.
- Keyboard focus adds a visible 2px blue outline with offset.

### Navigation
- The popover presents six equal tool selectors with a small SVG and 10px caption; hover and selection use the theme hover fill, and the active icon turns blue.
- Settings use three equal-width tabs on a padded field track; the active tab uses the hover surface and primary text color.

### Music Player
- Artwork is 64px square beside a 15px track title and 12px metadata. A slim progress bar and centered circular transport buttons occupy the row below; the primary play control is blue.

### Settings Toggle
- A 32px × 20px pill track uses a 14px circular thumb. The checked track turns blue; the control remains theme-aware when off.

## Do's and Don'ts

### Do:
- **Do** preserve the active Discord light or dark theme through the paired neutral surfaces.
- **Do** use blue for selected, primary, checked, and focus states, with a clear keyboard outline.
- **Do** keep controls compact, grouped, and labeled in plain language.
- **Do** use the existing small SVG line-icon style for tool navigation and transport.

### Don't:
- **Don't** retheme the surrounding Discord interface; scope visual changes to the plugin controls.
- **Don't** add decorative display typography, heavy internal shadows, or large promotional layouts to these utility surfaces.
- **Don't** rely on color alone for keyboard focus; retain the outline treatment.
