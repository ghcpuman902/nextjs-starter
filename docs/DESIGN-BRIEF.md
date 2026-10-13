# Design brief

Fill this in before any UI work. If a field is blank, ask or pick from refs; never default to a generic look.

## References (3-5)

| Ref (file in `docs/refs/` or named app) | Take from it |
| --- | --- |
| e.g. `refs/linear-inbox.png` | density, row height, muted chrome |
| e.g. Revolut app | big-number balance, icon-led actions |

## Personas and density

| Persona | Density | Notes |
| --- | --- | --- |
| e.g. first-time user | low: one task per screen | |
| e.g. power user | high: tables, shortcuts | |

## Defaults: visuals over paragraphs

Big numbers, icons, progress bars, charts and status chips before sentences. Text is a label, not an explanation.

## Tokens

```txt
colours: bg #… · fg #… · accent #… (one accent)
radius:  … px (inner = outer - padding)
font:    … / sizes 12·14·16·24·36
spacing: 4px grid; section gap …
```

## Never

- Form-like questions (occupation, income, age…) unless the brief asks for them.
- Generic gradient hero, purple/blue glow, emoji bullets.
- Walls of text; nested cards; eyebrow labels on everything.

## Done when

- Key screens screenshotted at mobile and desktop widths, both themes.
- Each screen side by side with its ref: hierarchy, density and tokens match.
- Reviewed with the taste skills (`emil-design-eng`, `better-ui`, `de-slop-ui-hierarchy`); see [Taste pass](./agent-workflow.md#taste-pass-before-done).
