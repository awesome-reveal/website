---
paths:
  - "src/components/**/*"
  - "src/styles/**/*"
---

# Materials

The icon shows a solid card behind a glass pane. The site uses the same two materials. The tokens are in `src/styles/theme.css`.

- Card: solid color, for content that a demo reveals. Use `box-shadow: var(--card-shadow)`. A filled button or a selected option gets only `var(--edge-light)`.
- Glass: only for UI that content passes under, such as the header, a menu or a floating label. Add the `glass` class to the element. The page bars use `--glass-bar`, without the rim.
- Keep code blocks, asides, the sidebar and text flat.
- Do not decrease `--glass-opacity`. Text on the glass then goes below 4.5:1 over a card (WCAG 1.4.3).
- Glass becomes opaque for reduced transparency, more contrast, forced colors and browsers without `backdrop-filter`, through `--glass-opacity`. Use the tokens, so that a new glass element gets this too.
- A native `<select>` menu, such as the version picker, cannot be glass.
