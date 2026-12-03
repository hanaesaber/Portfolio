# Design plan

Brief: Hanae Saber's portfolio, in the "designer's desk" language of the second
reference image: a blue cutting mat, torn spiral-notebook sheets, a pixel display
face, pink binder clips, a yellow folder, cursor and pencil.

## Color

| Token     | Hex       | Role                                              |
|-----------|-----------|---------------------------------------------------|
| mat       | `#2D63D8` | page background with a cutting-mat grid           |
| paper     | `#FBFAF6` | notebook sheets (squared 22px grid, punched holes) |
| blue      | `#2A5FE0` | pixel headings, pills, carets                      |
| pink      | `#EE4D9B` | numbers, the year, binder clips, sparkles          |
| sun       | `#FFC62E` | folder, ID badge, cursor, `>>>>` chevrons          |
| ink       | `#1D2433` | body text                                          |

## Type

- **Pixelify Sans** (700): "PORTFOLIO", section titles, numbers, sheet titles.
- **Nunito** (400–800): body, sub-headings with a small blue caret, pills.

## Layout

```
               (pills nav)
 [3D folder]  ┌● ● ● ● ● ● ● sheet ● ● ● ● ● ●┐  [3D clip]
              │ ┌PORT ┐          ┌─clip─┐      │
              │ └FOLIO┘ 2026     │ photo│      │
              │ Hanae Saber · roles └──────┘   │
 (info bar of pills)
 À PROPOS sheet: ID badge on lanyard + torn info card | intro, facets, langues
 SOMMAIRE >>>>  clipped tilted cards 01–10 linking to each sheet
 PROJETS >>>>   one sheet per project (01–03)
 GALERIE >>>>   one sheet per category (04–09)
 PARCOURS >>>>  one sheet: formation, stages, compétences, langues
 CONTACT >>>>   torn sheet + yellow email button, bottom pill bar
```

## Principles

- The one bold thing: the 3D desk objects around the cover sheet (folder, cursor,
  pencil, clip, sparkles) that float, tilt toward the pointer and spin on click.
- Numbering follows the sommaire: projects and galleries share one 01–09 sequence.
- Images: drop files into /public with the names in `src/content/portfolio.ts`;
  placeholders show the exact path until then.
- Quality floor: skip link, visible focus, reduced motion = no intro and static 3D,
  3D paused off-screen, canvas hidden from screen readers, mobile layout.
