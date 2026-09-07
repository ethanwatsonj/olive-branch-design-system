# Olive Branch Design System

Neutral, dense typography design system for platforms, prosumer creative tools, and developer tools — built with Next.js and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the kitchen sink.

## Type scale

Prefer semantic `type-*` utilities (size + leading + tracking + weight). Tokens live in `app/globals.css`.

| Style | Size | Use |
|-------|------|-----|
| `type-display-lg` | 36 | Rare hero moments |
| `type-display` | 28 | Product name, page hero |
| `type-title` | 22 | Page titles |
| `type-heading` | 18 | Section headings |
| `type-body-lg` | 16 | Lead copy, card titles |
| `type-body` | 14 | Default UI copy, buttons |
| `type-ui` | 13 | Dense chrome — trees, inspectors, sidebars |
| `type-label` | 14 | Form labels, compact controls |
| `type-caption` | 12 | Timestamps, hints, version |
| `type-code` | 12 mono | Tokens, IDs, inline code |

Size-only aliases: `text-caption` … `text-display-lg`. Tailwind `text-xs`–`text-3xl` are remapped onto this ramp.

## Components

| Component | Path | Notes |
|-----------|------|-------|
| Button | `components/ui/button.tsx` | `default`, `secondary`, `outline`, `ghost`, `destructive`, `link` · sizes `sm` / `default` / `lg` / `icon` |
| Input | `components/ui/input.tsx` | states `default` / `error` / `success` · sizes `sm` / `default` / `lg` |
| Card | `components/ui/card.tsx` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` |
| Badge | `components/ui/badge.tsx` | `default`, `secondary`, `outline`, `muted`, `positive`, `warning`, `danger`, `info`, `destructive` · sizes `sm` / `default` |
| Data grid | `components/ui/data-grid.tsx` | `DataGrid`, `DataGridTable`, `DataGridHeader`, `DataGridBody`, `DataGridFooter`, `DataGridRow`, `DataGridHead`, `DataGridCell`, `DataGridCaption` |

## Icons

[Tabler Icons](https://tabler.io/icons) via `@tabler/icons-react`. Import named icons; they are tree-shakable SVG components.

```tsx
import { IconSearch, IconPlus } from "@tabler/icons-react";

<IconSearch size={16} stroke={1.5} />
<Button size="icon" aria-label="Add">
  <IconPlus size={16} stroke={1.5} />
</Button>
```

**Defaults for Olive Branch:** `size={16}` and `stroke={1.5}` in dense chrome; color inherits via `currentColor`. Browse the full set at [tabler.io/icons](https://tabler.io/icons).

## Color system

Eleven-step primitive scales (`50`–`950`) plus semantic roles. Cool, high-contrast neutrals, slate primary, and crisp status accents (Cron / Vercel / Notion Calendar direction). Tokens live in `app/globals.css`; light/dark remaps semantics, not the primitives.

| Scale | Hue | Use |
|-------|-----|-----|
| `neutral` | Cool gray | Surfaces, text, borders |
| `primary` | Slate grey | Actions, focus rings, links |
| `positive` | Emerald | Success, confirmation (`success` alias) |
| `warning` | Bright amber | Caution, pending |
| `danger` | Crisp red | Error, destructive (`destructive` alias) |
| `info` | Crisp blue | Tips, help, metadata |

**Step guide:** `50`–`100` tints · `200`–`300` borders · `400`–`500` icons / mid · `600`–`700` solid fills (light) · `800`–`950` text / strong.

Prefer semantic tokens in components (`bg-primary`, `text-muted-foreground`, `border-danger`). Reach for scale steps (`bg-positive-100`, `text-neutral-600`) for tints, charts, and one-off chrome.

```tsx
<button className="bg-primary text-primary-foreground">Save</button>
<div className="bg-positive-50 text-positive-700 border border-positive-200">Synced</div>
```

## Theme

Class-based light/dark via `.dark`. Semantic roles remap per theme (e.g. light `primary` → `primary-600`, dark → `primary-400`).
