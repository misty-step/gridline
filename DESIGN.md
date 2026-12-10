# Undercurrent design system

Every token below exists in [src/client/styles/tokens.css](src/client/styles/tokens.css) with the same name and value, and nothing is declared here that the stylesheet omits. `./scripts/check doctor` fails if the two drift.

## Identity

Undercurrent maps the two currents every data center draws on: electric power and water. The visual system is built on that pair.

- **Amber is power, cyan is water.** `--power` colors megawatt and gigawatt figures, `--water` colors gallons. Neither hue is used for decoration, so a colored number always tells you which resource it measures.
- **Verified is solid, reported is hatched.** Capacity that rests on a permit, filing, disclosure or measurement is drawn as a solid fill. Capacity that only appears in press reports or unpermitted proposals is drawn with `--hatch-reported` and the proposed violet, and it is never added into a verified total.
- **Hazard stripes mean something is wrong.** `--hazard-stripe-amber` and `--hazard-stripe-crimson` appear only on contested or moratorium status, active litigation, and stale or degraded live data.
- **Quiet chrome, loud data.** Surfaces are near-black (dark) or chart paper (light) with neutral hairline borders. Color is reserved for the data and for one primary action per surface.
- **Plain words.** Labels are sentence case and say what a thing is ("Water undisclosed", "No traced footprint"). No code names, no slash-separated jargon.

Theme follows the operating system by default; the top bar cycles dark, light and auto. The choice is stored in `localStorage` and never written into shared links.

## Layout

Undercurrent is a full-bleed map canvas with floating Liquid Glass controls and serene frosted-matte reading sheets (`--bg-surface-glass`), built around four progressive-disclosure levels:

- **Level 0 (National canvas & floating capsules):** On cold load, the 50-state map fills the viewport. Four detached optical-glass islands float with `>= 8px` separation:
  - Top-left command capsule (`--capsule-height`): Undercurrent mark, instant search (`/` focuses it) with suggestion popover, and Explore toggle.
  - Top-right action cluster (`--dock-height`): Live, Stories, Map, and Theme controls.
  - Bottom-center lens dock (`--dock-height`): Capacity, Water, Grid, and Activity choices with a sliding optical-glass thumb (`--glass-thumb-bg`, `--glass-thumb-border`).
  - Bottom-left national ledger & legend capsule: quiet loading notice until ready, then proportional operating / planned / reported-only bar and Legend toggle.
- **Level 1 (Floating sheet or quick peek):** Opening Explore unfolds a floating left directory sheet (`--rail-width`, `--sheet-inset` from viewport edges). Hovering clusters or campuses shows a crisp translucent peek card.
- **Level 2 (Progressive dossier):** Selecting a campus opens a floating right dossier sheet (`--drawer-width`) and auto-closes Explore below `1560px` so the map stays unobstructed. Above the fold stays concise: title, primary View site action, 4 core KPIs, and a 1-line expandable Live conditions strip; deeper fields organize cleanly into Overview, Power & Water, and Record & Views tabs. **At 768px and below**, sheets dock from the bottom (`42%` peek and `88%` full) with touch targets at least `44px`.
- **Level 3 (Immersive parcel mode):** Inspecting a site zooms to high-resolution imagery and collapses chrome into a compact floating Parcel Card so real building footprints fill the canvas.
- **Optical glass vs. frosted reading surfaces:** Floating controls use translucent optical glass (`--glass-bg`, `--glass-blur`, `--glass-saturate`, directional `--glass-specular` highlight, `--glass-border`, `--glass-shadow`). Long-form reading sheets and modals use high-legibility frosted glass (`--bg-surface-glass`) backed by `--bg-surface-elevated` so WCAG AA contrast holds over bright satellite roofs as well as dark vector tiles.
- **Map overlays use the HUD tokens**, which stay dark in both themes so cluster pills and parcel reticles read cleanly over paper, dark vector tiles and satellite imagery. The legend matches the active map palette object.

## Typography

| Token | Value |
| --- | --- |
| `--font-display` | gradient, see `tokens.css` |
| `--font-sans` | gradient, see `tokens.css` |
| `--font-mono` | gradient, see `tokens.css` |

`--font-display` (Archivo, slightly expanded) is for the wordmark, campus names and modal titles. `--font-sans` is for interface text. `--font-mono` with tabular figures is for every quantity, coordinate and identifier.

| Token | Value |
| --- | --- |
| `--text-2xs` | `10px` |
| `--text-xs` | `11px` |
| `--text-sm` | `12px` |
| `--text-base` | `13px` |
| `--text-md` | `14px` |
| `--text-lg` | `16px` |
| `--text-xl` | `18px` |
| `--text-2xl` | `26px` |
| `--leading-tight` | `1.2` |
| `--leading-snug` | `1.35` |
| `--leading-normal` | `1.5` |

## Radii, spacing, layout, motion, z-index

| Token | Value |
| --- | --- |
| `--radius-xs` | `4px` |
| `--radius-sm` | `6px` |
| `--radius-md` | `10px` |
| `--radius-lg` | `14px` |
| `--radius-xl` | `20px` |
| `--radius-2xl` | `26px` |
| `--radius-full` | `999px` |
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `12px` |
| `--space-4` | `16px` |
| `--space-5` | `20px` |
| `--space-6` | `24px` |
| `--space-8` | `32px` |
| `--capsule-height` | `48px` |
| `--dock-height` | `40px` |
| `--sheet-inset` | `12px` |
| `--rail-width` | `348px` |
| `--drawer-width` | `432px` |
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` |
| `--ease-spring` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--duration-fast` | `120ms` |
| `--duration-base` | `180ms` |
| `--duration-slow` | `280ms` |
| `--z-map` | `0` |
| `--z-hud` | `10` |
| `--z-controls` | `20` |
| `--z-rail` | `30` |
| `--z-drawer` | `40` |
| `--z-topbar` | `50` |
| `--z-popover` | `60` |
| `--z-modal` | `70` |
| `--z-tooltip` | `80` |

Motion stays calm and purposeful: hover and press feedback at `--duration-fast`, sliding lens indicator and sheet entrances at `--duration-base` to `--duration-slow` with `--ease-spring` or `--ease-out`. Data stays still while it is being read. `prefers-reduced-motion: reduce` removes transitions, animations and map fly-to easing.

## Surfaces, borders, text, accent

| Token | Light | Dark |
| --- | --- | --- |
| `--bg-canvas` | `#e6e9ed` | `#05080c` |
| `--bg-surface` | `#f5f6f8` | `#0a0f15` |
| `--bg-surface-elevated` | `#ffffff` | `#101721` |
| `--bg-surface-glass` | `rgba(248, 250, 252, 0.86)` | `rgba(9, 14, 21, 0.84)` |
| `--bg-surface-hover` | `#ebeef2` | `#162030` |
| `--bg-surface-active` | `#dfe4ea` | `#1c2a3d` |
| `--bg-inset` | `#eceef2` | `#070b10` |
| `--glass-bg` | `rgba(250, 251, 253, 0.72)` | `rgba(11, 17, 25, 0.68)` |
| `--glass-bg-elevated` | `rgba(255, 255, 255, 0.84)` | `rgba(15, 23, 34, 0.82)` |
| `--glass-bg-hover` | `rgba(255, 255, 255, 0.9)` | `rgba(24, 35, 50, 0.82)` |
| `--glass-bg-active` | `rgba(255, 255, 255, 0.96)` | `rgba(31, 45, 64, 0.92)` |
| `--glass-border` | `rgba(16, 24, 40, 0.14)` | `rgba(200, 222, 246, 0.16)` |
| `--glass-specular` | `rgba(255, 255, 255, 0.85)` | `rgba(255, 255, 255, 0.18)` |
| `--glass-shadow` | `0 10px 30px rgba(16, 24, 40, 0.14), 0 2px 6px rgba(16, 24, 40, 0.08)` | `0 16px 40px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.38)` |
| `--glass-shadow-hover` | `0 14px 36px rgba(16, 24, 40, 0.18), 0 3px 10px rgba(16, 24, 40, 0.1)` | `0 20px 46px rgba(0, 0, 0, 0.66), 0 4px 12px rgba(0, 0, 0, 0.44)` |
| `--glass-thumb-bg` | `rgba(255, 255, 255, 0.92)` | `rgba(255, 255, 255, 0.12)` |
| `--glass-thumb-border` | `rgba(16, 24, 40, 0.14)` | `rgba(220, 236, 255, 0.24)` |
| `--glass-blur` | `22px` | `22px` |
| `--glass-saturate` | `185%` | `185%` |
| `--border-subtle` | `rgba(16, 24, 40, 0.1)` | `rgba(160, 188, 220, 0.1)` |
| `--border-default` | `rgba(16, 24, 40, 0.2)` | `rgba(160, 188, 220, 0.18)` |
| `--border-strong` | `rgba(16, 24, 40, 0.52)` | `rgba(160, 188, 220, 0.52)` |
| `--border-focus` | `#a85d00` | `#ffb020` |
| `--text-primary` | `#0d1420` | `#e9eef5` |
| `--text-secondary` | `#333d4b` | `#b4c0cf` |
| `--text-muted` | `#5a6675` | `#8492a5` |
| `--text-inverse` | `#ffffff` | `#05080c` |
| `--accent-primary` | `#a85d00` | `#ffb020` |
| `--accent-primary-hover` | `#8a4b00` | `#ffc247` |
| `--accent-primary-muted` | `rgba(168, 93, 0, 0.12)` | `rgba(255, 176, 32, 0.14)` |
| `--accent-primary-text` | `#8f4e00` | `#ffbe45` |
| `--shadow-sm` | `0 1px 2px rgba(16, 24, 40, 0.08)` | `0 1px 2px rgba(0, 0, 0, 0.5)` |
| `--shadow-md` | `0 4px 14px rgba(16, 24, 40, 0.12), 0 1px 3px rgba(16, 24, 40, 0.08)` | `0 6px 18px rgba(0, 0, 0, 0.6)` |
| `--shadow-lg` | `0 18px 44px rgba(16, 24, 40, 0.2), 0 4px 12px rgba(16, 24, 40, 0.1)` | `0 22px 48px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(160, 188, 220, 0.08)` |

## The two currents

| Token | Light | Dark |
| --- | --- | --- |
| `--power` | `#8f4e00` | `#ffb020` |
| `--water` | `#0b6a94` | `#38c8ff` |

## Map HUD

| Token | Light | Dark |
| --- | --- | --- |
| `--hud-bg` | `rgba(8, 12, 17, 0.9)` | `rgba(8, 12, 17, 0.9)` |
| `--hud-border` | `rgba(160, 188, 220, 0.26)` | `rgba(160, 188, 220, 0.26)` |
| `--hud-text` | `#e9eef5` | `#e9eef5` |
| `--hud-text-muted` | `#a9b6c6` | `#a9b6c6` |
| `--hud-power` | `#ffb020` | `#ffb020` |
| `--hud-water` | `#38c8ff` | `#38c8ff` |
| `--hud-ok` | `#3ddc97` | `#3ddc97` |
| `--hud-proposed` | `#b79cff` | `#b79cff` |
| `--hud-warn` | `#ff8a3d` | `#ff8a3d` |
| `--hud-crit` | `#ff5a5f` | `#ff5a5f` |

## Lifecycle status

Each status also has its own glyph shape in `.status-glyph--*`, so status never depends on color alone.

| Token | Light | Dark |
| --- | --- | --- |
| `--status-operational` | `#07663f` | `#3ddc97` |
| `--status-operational-bg` | `rgba(7, 102, 63, 0.1)` | `rgba(61, 220, 151, 0.12)` |
| `--status-operational-border` | `rgba(7, 102, 63, 0.36)` | `rgba(61, 220, 151, 0.36)` |
| `--status-expanding` | `#07655d` | `#2dd4bf` |
| `--status-expanding-bg` | `rgba(7, 101, 93, 0.1)` | `rgba(45, 212, 191, 0.12)` |
| `--status-expanding-border` | `rgba(7, 101, 93, 0.36)` | `rgba(45, 212, 191, 0.36)` |
| `--status-under-construction` | `#1d5fc4` | `#6cb2ff` |
| `--status-under-construction-bg` | `rgba(29, 95, 196, 0.1)` | `rgba(108, 178, 255, 0.13)` |
| `--status-under-construction-border` | `rgba(29, 95, 196, 0.36)` | `rgba(108, 178, 255, 0.38)` |
| `--status-permitted` | `#4347c9` | `#8f9bff` |
| `--status-permitted-bg` | `rgba(67, 71, 201, 0.1)` | `rgba(143, 155, 255, 0.14)` |
| `--status-permitted-border` | `rgba(67, 71, 201, 0.36)` | `rgba(143, 155, 255, 0.4)` |
| `--status-proposed` | `#6b4fc0` | `#b79cff` |
| `--status-proposed-bg` | `rgba(107, 79, 192, 0.1)` | `rgba(183, 156, 255, 0.14)` |
| `--status-proposed-border` | `rgba(107, 79, 192, 0.36)` | `rgba(183, 156, 255, 0.4)` |
| `--status-contested` | `#9c3f0e` | `#ff8a3d` |
| `--status-contested-bg` | `rgba(156, 63, 14, 0.11)` | `rgba(255, 138, 61, 0.14)` |
| `--status-contested-border` | `rgba(156, 63, 14, 0.42)` | `rgba(255, 138, 61, 0.46)` |
| `--status-moratorium` | `#c02626` | `#ff5a5f` |
| `--status-moratorium-bg` | `rgba(192, 38, 38, 0.11)` | `rgba(255, 90, 95, 0.14)` |
| `--status-moratorium-border` | `rgba(192, 38, 38, 0.42)` | `rgba(255, 90, 95, 0.46)` |

## Epistemic provenance

How a figure is known. `undisclosed` always renders as the word "Undisclosed", never as zero.

| Token | Light | Dark |
| --- | --- | --- |
| `--epistemic-measured` | `#07663f` | `#3ddc97` |
| `--epistemic-measured-bg` | `rgba(7, 102, 63, 0.1)` | `rgba(61, 220, 151, 0.12)` |
| `--epistemic-permitted` | `#1d5fc4` | `#6cb2ff` |
| `--epistemic-permitted-bg` | `rgba(29, 95, 196, 0.1)` | `rgba(108, 178, 255, 0.13)` |
| `--epistemic-filed` | `#4347c9` | `#8f9bff` |
| `--epistemic-filed-bg` | `rgba(67, 71, 201, 0.1)` | `rgba(143, 155, 255, 0.14)` |
| `--epistemic-disclosed` | `#07655d` | `#2dd4bf` |
| `--epistemic-disclosed-bg` | `rgba(7, 101, 93, 0.1)` | `rgba(45, 212, 191, 0.12)` |
| `--epistemic-estimated` | `#7a5c00` | `#e6c84a` |
| `--epistemic-estimated-bg` | `rgba(122, 92, 0, 0.12)` | `rgba(230, 200, 74, 0.13)` |
| `--epistemic-reported` | `#9c3f0e` | `#ff8a3d` |
| `--epistemic-reported-bg` | `rgba(156, 63, 14, 0.11)` | `rgba(255, 138, 61, 0.14)` |
| `--epistemic-reported-border` | `rgba(156, 63, 14, 0.42)` | `rgba(255, 138, 61, 0.46)` |
| `--epistemic-undisclosed` | `#c02626` | `#ff5a5f` |
| `--epistemic-undisclosed-bg` | `rgba(192, 38, 38, 0.11)` | `rgba(255, 90, 95, 0.14)` |

## Thermal regime, watershed stress, grid interconnection

| Token | Light | Dark |
| --- | --- | --- |
| `--thermal-free` | `#07663f` | `#3ddc97` |
| `--thermal-free-bg` | `rgba(7, 102, 63, 0.1)` | `rgba(61, 220, 151, 0.12)` |
| `--thermal-adiabatic` | `#7a5c00` | `#e6c84a` |
| `--thermal-adiabatic-bg` | `rgba(122, 92, 0, 0.12)` | `rgba(230, 200, 74, 0.13)` |
| `--thermal-peak` | `#c02626` | `#ff5a5f` |
| `--thermal-peak-bg` | `rgba(192, 38, 38, 0.11)` | `rgba(255, 90, 95, 0.14)` |
| `--thermal-unavailable` | `#5a6675` | `#8492a5` |
| `--thermal-unavailable-bg` | `rgba(90, 102, 117, 0.12)` | `rgba(132, 146, 165, 0.14)` |
| `--stress-low` | `#07663f` | `#3ddc97` |
| `--stress-low-medium` | `#07655d` | `#2dd4bf` |
| `--stress-medium-high` | `#7a5c00` | `#e6c84a` |
| `--stress-high` | `#9c3f0e` | `#ff8a3d` |
| `--stress-extremely-high` | `#c02626` | `#ff5a5f` |
| `--grid-energized` | `#07663f` | `#3ddc97` |
| `--grid-phased` | `#07655d` | `#2dd4bf` |
| `--grid-queue` | `#1d5fc4` | `#6cb2ff` |
| `--grid-contested` | `#c02626` | `#ff5a5f` |
| `--grid-upgrade` | `#7a5c00` | `#e6c84a` |

## Parcel zones, catalog tier, fuel mix

| Token | Light | Dark |
| --- | --- | --- |
| `--zone-boundary` | `#a85d00` | `#ffb020` |
| `--zone-operational` | `#07663f` | `#3ddc97` |
| `--zone-expansion` | `#6b4fc0` | `#b79cff` |
| `--zone-substation` | `#7a5c00` | `#e6c84a` |
| `--zone-cooling` | `#0b6a94` | `#38c8ff` |
| `--tier-flagship` | `#8f4e00` | `#ffbe45` |
| `--tier-registry` | `#333d4b` | `#b4c0cf` |
| `--tier-provisional` | `#6b4fc0` | `#b79cff` |
| `--fuel-nuclear` | `#6b4fc0` | `#b79cff` |
| `--fuel-gas` | `#9c3f0e` | `#ff8a3d` |
| `--fuel-coal` | `#4a5563` | `#7b8696` |
| `--fuel-wind` | `#07663f` | `#3ddc97` |
| `--fuel-solar` | `#8a6a00` | `#ffd23f` |
| `--fuel-hydro` | `#0b6a94` | `#38c8ff` |

## Semantic patterns

| Token | Light | Dark |
| --- | --- | --- |
| `--hazard-stripe-amber` | gradient, see `tokens.css` | gradient, see `tokens.css` |
| `--hazard-stripe-crimson` | gradient, see `tokens.css` | gradient, see `tokens.css` |
| `--hatch-reported` | gradient, see `tokens.css` | gradient, see `tokens.css` |

## Map palette

MapLibre paint properties cannot read CSS custom properties, so `DARK_MAP_PALETTE` and `LIGHT_MAP_PALETTE` in [src/client/lib/constants.ts](src/client/lib/constants.ts) repeat the lifecycle, stress, grid, tier and zone hex values above. `tests/tokens.test.ts` fails if they differ. The light palette is used only on the light vector basemap; imagery basemaps always use the dark palette.

## Accessibility

- Text, status and provenance colors meet WCAG AA (4.5:1) on every surface token in both themes. `--border-strong` meets 3:1 and marks form field boundaries.
- `:focus-visible` draws a 2px `--border-focus` outline on every interactive element.
- `/` focuses search, `Escape` closes the open popover, modal or dossier and returns focus to what opened it, and modals trap focus.
- Status, tier and provenance are always stated in text beside any color or pattern.
