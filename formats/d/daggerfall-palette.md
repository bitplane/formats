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
opened_by: "none known"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# Daggerfall palettes (PAL, COL)

The 256 colours for the pictures of the game Daggerfall. The pictures hold only colour numbers; most of them use the file `ART_PAL.COL`.

## How to recognise it

Only the length: 768 or 776 bytes.

## Versions and variants

| Length | Kind |
| --- | --- |
| 768 | only the colours |
| 776 | 8 bytes in front of the colours |

## What opens it

None known. Daggerfall Unity, a new program for the game, uses them.

## Documentation

- Daggerfall Unity, [DFPalette.cs](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/DFPalette.cs): code of a reader

## Samples



## Original software

- The Elder Scrolls II: Daggerfall

## Related formats

- [CFA animation (The Elder Scrolls)](../d/daggerfall-cfa.md) and [Daggerfall texture (TEXTURE.nnn)](../d/daggerfall-texture.md), pictures of the game
- [Redguard palette (COL)](../r/redguard-col.md), a later file of the same length by the same maker

## Technical specification

- With a length of 776 the colours begin at 8, otherwise at 0. The reader skips the 8 bytes.
- 256 colours follow, 3 bytes each: red, green, blue, 0 to 255.
- In the file `MAP.PAL` the values go only to 63. They are multiplied by 4.

## Open questions and notes

- The reader doesn't tell what the first 8 bytes are. In [Redguard palette (COL)](../r/redguard-col.md) they are the length of the file and a signature.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls_II:_Daggerfall>
- [DFPalette.cs](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/DFPalette.cs)
