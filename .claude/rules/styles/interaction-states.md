---
paths:
  - "src/components/**/*"
  - "src/styles/**/*"
---

# Hover and focus states

## Focus

The global `:root :focus-visible` rule in `src/styles/theme.css` draws a `--focus-ring-width` (2px) accent ring. That is separate from `--border-width` (1px): focus must remain distinct from a hover border. On a control, set only `outline-offset`, from the shape of the control:

- A control with a 1px border: `2px`. The gap keeps the ring separate from the border, so focus does not read as a thicker border.
- A control with a fill and no border: `2px`. The gap keeps the ring visible on an accent fill.
- A control in a group with little padding, such as an option of `ChoiceControl`: `1px`, so that the ring does not touch the border of the group.
- Where an outside ring would overlap a sibling or be clipped, use an inset ring: `-3px` leaves a 1px gap inside the edge, such as the split halves of `PageActions`. The code block pre uses `-2px`, which stays inside its clipped frame.

Starlight puts the Expressive Code CSS in a cascade layer, so the global ring wins over the focus style of Expressive Code. Change the ring of a code block in `theme.css`. A `styleOverrides` value in `astro.config.mjs`, such as `focusBorder`, has no effect on it.

## Hover

- A control with a border changes its border to `--sl-color-text-accent`, with a `--hover-duration` transition. The sponsor link in `SiteCredits.astro` uses `--sl-color-red`, the color of its heart icon. A filled marker button uses `--ink`, since accent is marker-colored in the dark theme.
- An icon or text control changes its color from `--sl-color-gray-2` to `--sl-color-white`.
- Put the `:hover` rule of a button, a select or a toggle in `@media (hover: hover)`. After a tap on a touch screen, `:hover` stays on until the next tap in a different place, and these controls stay on the page. A link that opens a new page does not need this media query.
