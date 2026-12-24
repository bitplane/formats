---
id: daggerfall-palette
name: "Daggerfall palettes (PAL, COL)"
also_known_as: ["The Elder Scrolls II: Daggerfall palette", "ART_PAL.COL"]
kinds: ["raster"]
extensions: ["pal", "col"]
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
needs: ["date", "samples"]
---

# Daggerfall palettes (PAL, COL)

The 256 colours for the pictures of the game Daggerfall. The pictures hold only colour numbers; most of them use the file `ART_PAL.COL`.

## How to recognise it

Only the length: 768 or 776 bytes.

## Versions and variants

| Length | Kind |
| --- | --- |
| 768 | only the colours |
| 776 | 8 bytes in front of the colours. This is the palette file of the paint program Autodesk Animator Pro |

## What opens it

| Program | What it does |
|---|---|
| [Daggerfall Unity](https://github.com/Interkarma/daggerfall-unity) (C#) | a new program for the game, reads both lengths to draw the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Daggerfall Unity, [DFPalette.cs](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/DFPalette.cs): code of a reader
- openscrolls, [COL files](https://github.com/tamentis/openscrolls/blob/d26036e7947982d39c5143cc5096f15c45adea55/doc/andux/col.html), a description by Andux

## Samples

None recorded yet.

## Original software

- The Elder Scrolls II: Daggerfall

## Related formats

- [CFA animation (The Elder Scrolls)](../d/daggerfall-cfa.md) and [Daggerfall texture (TEXTURE.nnn)](../d/daggerfall-texture.md), pictures of the game
- [Redguard palette (COL)](../r/redguard-col.md), a later file of the same length by the same maker

## Technical specification

- With a length of 776 the colours begin at 8, otherwise at 0. The 8 bytes are the length of the file (4), the number 0xB123 (2) and a version (2), which is 0, all with the low byte first.
- 256 colours follow, 3 bytes each: red, green, blue, 0 to 255.
- In the file `MAP.PAL` the values go only to 63. They are multiplied by 4.

## Open questions and notes

- The head is from the description by Andux; the reader skips it. In the colours both agree. `MAP.PAL` is only in the reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls_II:_Daggerfall>
- [COL files](https://github.com/tamentis/openscrolls/blob/d26036e7947982d39c5143cc5096f15c45adea55/doc/andux/col.html)
- [DFPalette.cs](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/DFPalette.cs)
