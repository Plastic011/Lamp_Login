# Lamp Light Effect (React + Framer Motion)

Just the lamp: a click-to-toggle desk lamp with a warm flicker-on light
cone, glowing bulb, floor spill, and ambient scene bloom.

## Run it

```bash
npm install
npm run dev
```

Click the lamp (or press Enter/Space when it's focused) to toggle.

## Files

- `src/Lamp.jsx` — all the animation logic and markup
- `src/Lamp.css` — layout/positioning for the glow layers and cone
- `src/App.jsx` — just renders `<Lamp />`

## How the light effect is layered

From back to front:

1. **`.ambient`** — a huge, very soft radial gradient centered on the
   lamp that fades in over the whole scene (`opacity` 0 → 1, 1.4s) —
   this is what makes the room feel lit, not just the lamp itself.
2. **`.floor-glow`** — a wide blurred ellipse near the base, fades in
   ~150ms after the bulb starts, like light settling on the floor.
3. **`.bulb-glow`** — a small blurred radial gradient right at the
   shade. On toggle-on it runs a **flicker sequence**
   (`opacity: [0, 0.7, 0.1, 0.9, 0.25, 1, ...]` with matching `times`)
   to mimic a real bulb stuttering on, then settles into an infinite,
   very subtle "breathing" loop (±4% scale, ±12% opacity) so the light
   doesn't feel static while left on.
4. **`.cone`** — an SVG triangle filled with a `radialGradient` (warm
   center fading to transparent) plus an `feGaussianBlur` filter for
   soft edges, with `mix-blend-mode: screen` so it brightens whatever
   it overlaps instead of sitting on top like a flat shape.
5. **Shade `<rect>`** — animates `fill` from dark gray to warm cream
   and gets an SVG glow filter (`feGaussianBlur` + `feMerge`) applied
   only while lit.
6. **Pull tab** — `whileTap={{ y: 16, scaleY: 1.18 }}` with a snappy
   spring, so pressing it visibly tugs the chain down before springing
   back — independent of the on/off state, so it feels tactile every
   click.

## Customizing

- **Warmth/intensity:** all the glow colors are `rgba(255, ...)` warm
  ambers — nudge the alpha values in `Lamp.css` for a brighter or
  dimmer effect.
- **Flicker feel:** the keyframe arrays in the `bulb-glow` `animate`
  prop in `Lamp.jsx` — add more steps for a longer stutter, or remove
  steps for a cleaner instant-on.
- **Cone width/spread:** the `<polygon points="170,4 300,300 40,300">`
  in `Lamp.jsx` — narrower top-point spacing = tighter beam, wider
  bottom points = broader spread.
- **Reduced motion:** if you want to respect
  `prefers-reduced-motion`, wrap the flicker/breathe animations in a
  media query check and fall back to a plain opacity fade.

A standalone, zero-build HTML version of this same effect (pure CSS/JS,
open directly in a browser) is included separately if you just want to
preview or embed it without React.
