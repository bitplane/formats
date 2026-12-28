---
id: medieval-ii-texture
name: "Medieval II: Total War texture"
also_known_as: ["M2TW texture"]
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["texture"]
mime_types: []
platforms: ["Windows"]
developers: ["The Creative Assembly"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the first converter, named in the source of Medieval2 GUI Toolkit"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "MIME type"]
---

# Medieval II: Total War texture

Textures of the strategy game Medieval II: Total War. Each file is a DDS picture with 48 extra bytes in front.

## How to recognise it

The file begins with `01 00 00 00 30 00 00 00 00 00 00 00` and the letters `dds`. At offset 48 stands `DDS `. The extension is `.texture`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Medieval2 GUI Toolkit](https://github.com/ProJ-Yeet/Medieval2-GUI-Toolkit/blob/dfc2efd598d569c3e86539adc6bab6add9e8dbf6/main/unittransfer/sprites.py) | open program for changing the game; turns TGA and DDS pictures into `.texture` files |
| Any DDS reader | after the first 48 bytes are cut off |

## Documentation

- [Medieval2 GUI Toolkit, `sprites.py`](https://github.com/ProJ-Yeet/Medieval2-GUI-Toolkit/blob/dfc2efd598d569c3e86539adc6bab6add9e8dbf6/main/unittransfer/sprites.py): the header, taken over from alpaca's `texture_converter.py` of 2006

## Samples

None recorded yet.

## Original software

- [Medieval II: Total War Gold Edition demo](https://archive.org/details/DemosMedieval2TotalWar_201705) (Windows)

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the picture inside

## Technical specification

From the source of Medieval2 GUI Toolkit:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | `01 00 00 00 30 00 00 00 00 00 00 00` |
| 12 | 3 | `dds` |
| 15 | 12 | always `00 44 E2 12 00 98 62 12 03 C0 DA 12` |
| 27 | 2 | 4096 for DXT1, 16384 for DXT5; low byte first |
| 29 | 15 | always the same bytes |
| 44 | 4 | height of the picture, copied from the DDS header |
| 48 | | the DDS file, unchanged |

The toolkit writes only DXT1 and DXT5.

## Open questions and notes

None recorded yet.

## Sources

- [Medieval2 GUI Toolkit, `sprites.py`](https://github.com/ProJ-Yeet/Medieval2-GUI-Toolkit/blob/dfc2efd598d569c3e86539adc6bab6add9e8dbf6/main/unittransfer/sprites.py)
