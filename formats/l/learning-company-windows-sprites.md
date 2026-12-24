---
id: learning-company-windows-sprites
name: "Learning Company sprites for Windows (RUND)"
also_known_as: ["RUND sprites"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dll", "dat", "rsc"]
mime_types: []
platforms: ["Windows"]
developers: ["The Learning Company"]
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
needs: ["date", "samples", "second reader"]
---

# Learning Company sprites for Windows (RUND)

Pictures from the Windows versions of learning games by The Learning Company, such as Treasure Mountain!, Treasure Cove!, Operation Neptune and Gizmos & Gadgets. They sit as resources in files of the 16-bit Windows program format (NE), whatever the ending says. All have 256 colours. There are two kinds: single pictures with the mark `RUND`, and sets with a list of offsets.

## How to recognise it

The file is an NE program file: `MZ` at the start and `NE` where the number at offset 60 points. In the DLLs and in `SORTER.RSC` the pictures are resources of type FF01h. The labyrinth and reader files use type numbers of 7900h and up. A single picture has `RUND` at offset 4 of the resource.

## Versions and variants

| Kind | Found in |
|---|---|
| `RUND`, one picture | `TMT256.DLL` (Treasure Mountain!), `TCV256.DLL` (Treasure Cove!), `NEP256.DLL` (Operation Neptune) |
| set of pictures | `SORTER.RSC`, `LABRNTH1.RSC` and `LABRNTH2.RSC` of Operation Neptune |
| full screen | `LABRNTH1.RSC`, `LABRNTH2.RSC`, `READER1.RSC` and `READER2.RSC` of Operation Neptune |

The games also have files for 16 colours (`TMT16.DLL`, `GIZMO16.DAT`). They aren't described.

## What opens it

| Program | What it does |
|---|---|
| [OpenGizmos, asset_tool](https://github.com/sp00nznet/OpenGizmos/blob/56b699c64e654092e670eb3cc6f6464d15f6960e/src/tools/asset_tool.cpp) (C++) | takes the `RUND` pictures and others out and writes BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GAME_FORMATS.md](https://github.com/sp00nznet/OpenGizmos/blob/56b699c64e654092e670eb3cc6f6464d15f6960e/docs/GAME_FORMATS.md) of OpenGizmos, notes on the files of each game
- [`asset_tool.cpp`](https://github.com/sp00nznet/OpenGizmos/blob/56b699c64e654092e670eb3cc6f6464d15f6960e/src/tools/asset_tool.cpp), the reader for `RUND`
- [`extract_sorter_sprites.ps1`](https://github.com/sp00nznet/OpenGizmos/blob/56b699c64e654092e670eb3cc6f6464d15f6960e/tools/extract_sorter_sprites.ps1), the reader for sets
- [FORMATS.md](https://github.com/sp00nznet/operationneptune/blob/d22c8a159f317aaec9f39eeb658bd1f0d1492751/docs/FORMATS.md) of a later project by the same author, on Operation Neptune

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [Treasure Mountain graphics](../t/treasure-mountain-graphics.md): the files of the DOS version
- [BMP](../b/bmp.md): `AUTO256.BMP` holds the palette for Operation Neptune

## Technical specification

Numbers have the low byte first. In the resource table of these files both the place and the length of a resource count in units of the file's own alignment, 512 bytes.

**`RUND`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | `RUND` |
| 8 | | packed pixels, one byte each, from the top row down |

The packing doesn't stop at the end of a row. A byte below 128 says how many plain bytes follow. From 128 on, the low 7 bits say how often to repeat the next byte.

**Sets**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 1 |
| 2 | 2 | number of pictures |
| 4 | 10 | not known |
| 14 | 4 each | where each picture starts, counted from the start of the resource |

In some sets the first two numbers have the high byte first, and the list starts at offset 16. The offsets still have the low byte first.

The rows are packed one by one:

| Bytes | Meaning |
|---|---|
| `FF` value count | the value, count + 1 times |
| `00` | end of the row |
| other | one pixel |

No width or height was found in the set. The height can be had by counting the row ends. The reader guesses the width.

**Full screens** have a head of 42 bytes, with the width (640) at offset 38 and the height (480) at 40. The packing is the same but without row ends, so runs and single pixels go on from one row to the next.

**Palette.** The pictures have none.

- Operation Neptune: the palette of `AUTO256.BMP` from the installer fits `NEP256.DLL`. The `.RSC` files have palettes of their own, as resources of type FF02h with 1536 bytes, two for each colour value.
- Treasure Mountain! and Treasure Cove!: not found by the authors of the reader.

Colour 0 is clear.

## Open questions and notes

- In the palettes with two bytes for each value, the notes say that the first byte is 0 and the second counts. The program takes the first and says that both are the same. Nobody has compared this with a file for this page.
- The notes give the general layout for the other games by the same company, but their authors could not decode the pictures of OutNumbered! that way.
- In the packing with `FF`, both notes and the script for the sets add 1 to the count. The older C++ code in the same repository doesn't: it repeats the value exactly count times, and once for 0. The notes are followed here.
- Both descriptions are by the same author. No second reader was found in a short search.

## Sources

- Date: no source
- [GAME_FORMATS.md](https://github.com/sp00nznet/OpenGizmos/blob/56b699c64e654092e670eb3cc6f6464d15f6960e/docs/GAME_FORMATS.md)
- [`asset_tool.cpp`](https://github.com/sp00nznet/OpenGizmos/blob/56b699c64e654092e670eb3cc6f6464d15f6960e/src/tools/asset_tool.cpp)
- [`extract_sorter_sprites.ps1`](https://github.com/sp00nznet/OpenGizmos/blob/56b699c64e654092e670eb3cc6f6464d15f6960e/tools/extract_sorter_sprites.ps1)
- [FORMATS.md](https://github.com/sp00nznet/operationneptune/blob/d22c8a159f317aaec9f39eeb658bd1f0d1492751/docs/FORMATS.md)
