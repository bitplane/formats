---
id: nintendo-ds-jnlib-layout
name: "Nintendo DS layout files of JNLIB (BNCD, BNLL, BNCL, BNBL)"
also_known_as: ["JNCD", "JNLL", "JNCL", "JNBL"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["bncd", "bnll", "bncl", "bnbl"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Nintendo"]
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
needs: ["date", "samples", "specification"]
---

# Nintendo DS layout files of JNLIB (BNCD, BNLL, BNCL, BNBL)

Small files with the arrangement of a Nintendo DS screen: where texts, pictures and buttons stand. `BNCD` differs from the others, for it holds sprites with their tiles.

## How to recognise it

| Extension | Mark | Contents |
|---|---|---|
| `.bncd` | `JNCD` | sprites with their tiles |
| `.bnll` | `JNLL` | places of texts |
| `.bncl` | `JNCL` | places of sprites |
| `.bnbl` | `JNBL` | places of buttons |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroLyt.c) (Windows, C) | opens all four. It writes `.bncd` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm) by Martin Korth: names the marks and says little about their contents

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo DS cells and cell animations (NCER, NANR)](../n/nintendo-ds-ncer-nanr.md)
- [Nintendo screen layout (BRLYT, BCLYT, BFLYT)](../n/nintendo-bflyt.md): layout file of Nintendo's later consoles

## Technical specification

Numbers have the low byte first.

**Layouts:** mark (4 bytes), 0 (2), number of entries (2), entries.

- `JNLL`, 12 bytes each: x and y (2 each), distance of letters and of lines (1 each, with sign), colour (1), palette and font (4 bits each), offset of the text (4). The text has 2 bytes for each letter.
- `JNCL`, 8 bytes each: x and y (2 each), number of the sprite (4).
- `JNBL`, 6 bytes each: x and y (2 each), width and height (1 each).

In x and y the low 12 bits are the place, with sign. Bits 12 and 13 say from where it counts, and bits 14 and 15 how the thing is aligned to it.

**Sprites, `JNCD`:** version (2 bytes), number of sprites (2), offsets of the sprites, of their parts and of the tiles, length of the tiles, and the distance of the tile numbers as a power of two from 0 to 3 (4 each). The head has 28 bytes. A sprite has 6 bytes: width and height (1 each), number of its first part and number of parts (2 each). A part has 12 bytes: 6 in the form that the console itself uses, and the tile number at 8 (2 bytes).

## Open questions and notes

- There is also `BNGL`. No description of it was found.
- Still to find: layout of BNGL

## Sources

- Date: no source
- [NitroPaint: `combo2d.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/combo2d.c)
- [NitroPaint: `NitroCell.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCell.c)
- [NitroPaint: `README.md`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/README.md): list of formats
- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm)
