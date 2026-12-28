---
id: winvfx-fnt
name: "WinVFX font"
also_known_as: ["StarLancer FNT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2000"
date_basis: "sourced limit: the year of the game StarLancer"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "specification"]
---

# WinVFX font

Fonts of the game StarLancer, drawn by WinVFX, a library for pictures in games. The letters have smooth edges: a pixel says how much of it is covered by ink.

## How to recognise it

The first two bytes are `2.` or `1.`, followed by two zeroes. Other programs use the ending `.fnt` for quite different files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenReliant](https://github.com/OpenReliant/openreliant) | a new engine for the game; its tool `sltool` lists the letters and draws them all into a PNG file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenReliant: [`fnt.md`](https://github.com/OpenReliant/openreliant/blob/640467c615bc164965a5e6fb4a9c5b41e1c89bba/docs/formats/fnt.md) (the repository has files with instructions for AI tools)

## Samples

None recorded yet.

## Original software

- [StarLancer demo](https://archive.org/details/sldemo): 2000
- [StarLancer](https://archive.org/details/starlancer_202511): the full game; its data are in archives such as `RESOURCE.HOG` (57,404,789 bytes)
- [StarLancer, USA](https://archive.org/details/StarLancerUSA): images of both discs

The fonts are not visible in the file lists; they are probably inside the `.HOG` archives.

None of them was opened for this page.

## Related formats

- [VFX pictures](../p/panzer-general-shp.md): the pictures for the same library
- [StarLancer texture cache](../s/starlancer-texture-cache.md): the textures of the game

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `2.` or `1.` and two zeroes, the version |
| 4 | 4 | number of entries in the list |
| 8 | 4 | height of all letters |
| 12 | 4 | not known; the library doesn't read it |
| 16 | 4 each | place of each letter, counted from the start of the file; 0 for none |

The number of the entry is the code of the character. Codes 0 to 31 are empty, 32 to 127 are ASCII. Larger fonts have letters with accents from 128 to 255. The list can be longer than 256, but the rest is empty.

**Letter:** the width (4 bytes), then width × height bytes, row by row. A byte goes from 0, no ink, to 16, full ink. There is no other value for the width, so the next letter stands right after it.

The game can give the library a table that turns each of these values into a colour. In the table, 255 means that nothing is drawn. So the colour of a text isn't in the font.

Some fonts have 768 more bytes at the end: 256 colours of red, green and blue, with values up to 63. It isn't known what they are for.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/StarLancer>
- [`fnt.md`](https://github.com/OpenReliant/openreliant/blob/640467c615bc164965a5e6fb4a9c5b41e1c89bba/docs/formats/fnt.md)
