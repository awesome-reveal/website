---
paths:
  - "src/components/**/*"
  - "src/styles/**/*"
---

# Materials

The icon shows a solid card behind a glass pane. The site uses the same two materials. The tokens are in `src/styles/theme.css`.

- Card: solid color, for content that a demo reveals. Use `box-shadow: var(--card-shadow)`. Buttons and selected options stay flat.
- Glass: for UI that content passes under, such as the header, a menu or a floating label, and for the semi-transparent cards that hold a demo or a feature. Add the `glass` class to the element. A card also sets `background-color: var(--surface-card)`. The page bars use `--glass-bar`, without the rim.
- Except for the page bars, glass is lighter than the page in both themes, through `--glass-fill`. Do not use a darker fill: the surface then looks sunken, but its shadow says that it floats.
- Do not put `clip-path` on a `.glass` element. It cuts off the shadow. Clip a child instead.
- The `::after` of `.glass` draws the rim. Do not add a border or an inset shadow: the edge then has two lines.
- Keep code blocks, asides, the sidebar and text flat.
- Do not decrease `--glass-opacity`. Text on the glass then goes below 4.5:1 over a card (WCAG 1.4.3).
- Glass becomes opaque for reduced transparency, more contrast, forced colors and browsers without `backdrop-filter`, through `--glass-opacity` and `--surface-card`. Use the tokens, so that a new glass element gets this too.
- A native `<select>` menu, such as the version picker, cannot be glass.
