---
version: alpha
colors:
  brand: "#c51b60"
  background: "#f1f2f5"
  surface: "#ffffff"
  text: "#101216"
  muted: "#4c5668"
  border: "#e6e8ed"
typography:
  sans:
    fontFamily: "Inter, sans-serif"
rounded:
  card: "12px"
  control: "8px"
---

## Overview

A calm operational interface for investigating incidents and reviewing agent decisions. Use the approved home and console references as the layout authority. Keep facts and decisions legible; never decorate or fabricate runtime state.

## Colors

Use the berry accent for primary actions, selected scenarios, links, and timeline markers. Surfaces are neutral white and light gray in light mode, with neutral dark surfaces in dark mode. Semantic error and connection states retain their meaning.

## Typography

Inter supports Cyrillic and Latin. Use restrained weights and clear hierarchy. UI copy is Russian and must wrap without clipping.

## Layout

The home screen uses an open single composition. The desktop console keeps incident/observation, investigation/journal, and decision/result in three columns. Preserve the existing mobile panel ordering.

## Elevation & Depth

Use thin borders and no heavy shadows or gradients.

## Shapes

Cards use modest rounding; controls are slightly tighter. Events use outlined circular markers.

## Components

Use the existing controls and state handling. Runtime tokens and component styles are owned by `frontend/app/globals.css`; the values above document the shared light-theme design intent. Dark values are defined alongside them there.

## Do's and Don'ts

Do preserve keyboard focus, readable status, and real application data. Do not alter API contracts, decision logic, replay, or session recovery for visual changes.
