# Brew Loyalty page design system

Pulled from peachykeandev.com and the shop card demos (Odd's, Flora, the
white-label template). Use it for /loyalty, /pilot and anything Brew Loyalty.

## Palette

| Role | Color | Where |
| --- | --- | --- |
| Page | `#f5f0e8` cream | body background |
| Band | `#ede8df` sand | alternating sections |
| Card | `#ffffff` | program cards, answer cards |
| Line | `#e8e0d4` | card borders, dividers |
| Ink | `#3d3530` | headings, dark buttons, CTA band |
| Body | `#1a1410` at 65% opacity | paragraphs |
| Accent | `#bf5a38` terracotta | eyebrows, primary buttons, punches |
| Empty punch | `#ded2c4` | unfilled stamp circles |
| Shop panels | each shop's own brand color | behind card pictures |

## Type

System sans (no web font). One weight jump per level.

- Eyebrow: 12px, bold, uppercase, 0.18em tracking, terracotta.
- H1: 36px mobile / 48px desktop, bold, 1.1 line height, tight tracking, ink.
- H2: 28px mobile / 32px desktop, bold, 1.15, ink.
- Section label: 14px, bold, uppercase, 0.08em tracking, ink.
- Body: 16 to 18px, 1.6 line height, body color.
- Small print: 14px, body color.

## Spacing and shape

- Content width 880px, 20px side padding.
- Sections 32px top and bottom on phones, 40 to 56px on desktop.
- Cards: 16px radius (`rounded-2xl`); hero card 24px (`rounded-3xl`).
- Buttons: full pill, 12px by 24px, 14px semibold. Primary terracotta,
  secondary ink outline.

## Signature touches

- The punch-card motif: a cream card with a row of terracotta stamp circles,
  checks in the filled ones and a "FREE" ring on the last. Used in the hero
  and the link preview image (`public/loyalty/og.png`).
- Each shop's card picture sits on a panel in that shop's brand color.
- Numbered terracotta circles for steps.
- A dark ink band for the closing call to action.
- Copy is short, plain and local: "on your customers' phones", "no app".

## Words to use

- Founding shops: "We're looking for three founding shops in Asheville.
  Founding shops get setup done for them, including moving their paper stamps
  over on day one."
- Price: "$19 a month per location."
- Trial: "Free for 28 days, no card needed."
- Don't promise anything not yet decided (price lock, stamp time, pilot
  length, never texting customers).
