---
id: to-love-ru-tex
name: "To Love-Ru texture (tex)"
also_known_as: []
kinds: ["texture"]
extensions: []
mime_types: []
platforms: ["Nintendo DS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["original software", "extension", "samples", "second reader", "specification"]
---

# To Love-Ru texture (tex)

A single texture for the Nintendo DS. NitroPaint names the kind after To Love-Ru, a manga series.

## How to recognise it

The first four bytes are `tex` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/texture.c) (Windows, C) | opens and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

Not found. Games of the series for the Nintendo DS were looked for in the titles of archive.org, in Latin and in Japanese letters.

## Related formats

- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds 1 to 7 of the console

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `tex` and a zero |
| 4 | 2 | not known |
| 6 | 2 | texture kind of the console |
| 8 | 2 | width as a power of two: 8 << n |
| 10 | 2 | height as a power of two: 8 << n |
| 12 | 4 | offset of the colours |
| 16 | 4 | length of the colours |
| 20 | 4 | not known |
| 24 | 4 | offset of the pixels |
| 28 | 4 | length of the pixels |
| 32 | 4 | offset of the palette numbers |
| 36 | 4 | length of the palette numbers |

Only kind 5, blocks of 4×4 pixels, has palette numbers. They are half as long as the pixels.

## Open questions and notes

- The first game of the series came out for the Nintendo DS in 2008. Whether the files are from this game wasn't checked.
- Still to find: exact game and maker

## Sources

- Date: no source
- [Wikipedia: To Love Ru](https://en.wikipedia.org/wiki/To_Love_Ru)
- [NitroPaint: `texture.h`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/texture.h)
