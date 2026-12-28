---
id: daggerfall-sky
name: "Daggerfall sky (SKYnn.DAT)"
also_known_as: ["SKY file"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Daggerfall sky (SKYnn.DAT)

The sky of Daggerfall (1996), the second game of The Elder Scrolls. One file has 64 large pictures: 32 for the east and 32 for the west. Each of the 32 steps has its own palette.

## How to recognise it

There is no signature. The name is `SKY` with two digits and the ending `.dat`. By the offsets below, a file has 7,758,080 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Daggerfall Unity](https://github.com/Interkarma/daggerfall-unity) | a new engine for the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Daggerfall Unity, [`SkyFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/SkyFile.cs): the reader

## Samples

- [Daggerfall](https://archive.org/details/1996_10_10_Daggerfall): `DAGGER/ARENA2/SKY00.DAT` of 6 September 1996 (not opened)

## Original software

- [Daggerfall](https://archive.org/details/1996_10_10_Daggerfall), Bethesda Softworks, the CD, with files of September 1996, for DOS
- [Daggerfall 1.0.165](https://archive.org/details/the-elder-scrolls-chapter-ii-daggerfall-us-1996-dos-1.0.165), the American CD, for DOS

None of them was opened for this page.

## Related formats

- [Daggerfall texture (TEXTURE.nnn)](../d/daggerfall-texture.md): the textures of the same game
- [Daggerfall palettes (PAL, COL)](../d/daggerfall-palette.md): the palette files; the palettes here have the same length of 776 bytes

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 × 776 | palettes. Each has 8 bytes that the reader skips, then 256 colours of three bytes |
| 24,832 | 524,288 | not read; the meaning isn't stated |
| 549,120 | 32 × 112,640 | pictures of the east sky |
| 4,153,600 | 32 × 112,640 | pictures of the west sky |

A picture has 512 × 220 pixels with one byte each, row by row from the top. Nothing is packed. Picture n of both halves uses palette n.

## Open questions and notes

- 524,288 bytes are 32 × 16,384. That would be one table for each palette, but the source doesn't say so.
- The Elder Scrolls wiki (UESP) also describes the format (not checked: the site refuses automated readers).

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls_II:_Daggerfall>
- [`SkyFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/SkyFile.cs)
