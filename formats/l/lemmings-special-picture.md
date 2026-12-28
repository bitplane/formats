---
id: lemmings-special-picture
name: "Lemmings special picture (VGASPEC)"
also_known_as: ["vgaspecX.dat"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["DMA Design"]
first_released: "<=1991"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Lemmings special picture (VGASPEC)

A few levels of Lemmings for DOS are one large picture and not a set of ground pieces. Each of them is in a file `vgaspec0.dat` and so on, with its own colours.

## How to recognise it

There is no signature. It is a DAT file of Lemmings with one section; [Lemmings graphics set (VGAGR and GROUND)](../l/lemmings-graphics-set.md) has the header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Lemmings.ts](https://github.com/tomsoftware/Lemmings.ts) | an open rebuild of the game that reads the original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [vgaspecX.dat file format](https://www.camanis.net/lemmings/files/docs/lemmings_vgaspecx_dat_file_format.txt): all of the layout
- [`vga-spec-reader.ts`](https://github.com/tomsoftware/Lemmings.ts/blob/10c7c8b9167258503d02589cf048e2d83a43dd0a/src/game/resources/lemmings/vga-spec-reader.ts) in Lemmings.ts

## Samples

- [Lemmings](https://archive.org/details/lemmings_original_ms-dos_201705): `lemmings.zip` has `vgaspec0.dat` to `vgaspec3.dat`

## Original software

- [Lemmings](https://archive.org/details/lemmings_original_ms-dos_201705) (Psygnosis, DOS)
- [Lemmings, disk images](https://archive.org/details/000067-Lemmings) (DOS); the tracks with the copy protection are missing. There is [a second set](https://archive.org/details/001202-Lemmings)

None of them was opened for this page.

## Related formats

- [Lemmings graphics set (VGAGR and GROUND)](../l/lemmings-graphics-set.md): the outer packing and the normal scenery

## Technical specification

First unpack the section as described on the page of the [graphics set](../l/lemmings-graphics-set.md). The result:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 24 | 8 VGA colours: red, green, blue from 0 to 63 |
| 24 | 16 | EGA colours |
| 40 | to the end | the picture, packed a second time |

The second packing works with bytes, forwards:

| Byte n | Meaning |
|---|---|
| 0x00–0x7F | the next n + 1 bytes are copied as they are |
| 0x80 | end of a part |
| 0x81–0xFF | the next byte is repeated 257 − n times |

There are 4 parts. Each part unpacks to 14,400 bytes and is a strip of 40 rows, 960 pixels wide, with 3 bit planes one after another, the lowest first. The top bit of a byte is the left pixel. The strips lie below each other, so the picture is 960 × 160 pixels.

A pixel with value 0 is clear. Values 1 to 7 become colours 9 to 15 of the screen. Lemmings.ts puts the left side of the picture at pixel 304 of the level.

## Open questions and notes

None recorded yet.

## Sources

- <https://en.wikipedia.org/wiki/Lemmings_(video_game)>: year of the DOS version
- [vgaspecX.dat file format](https://www.camanis.net/lemmings/files/docs/lemmings_vgaspecx_dat_file_format.txt)
- [`vga-spec-reader.ts`](https://github.com/tomsoftware/Lemmings.ts/blob/10c7c8b9167258503d02589cf048e2d83a43dd0a/src/game/resources/lemmings/vga-spec-reader.ts)
