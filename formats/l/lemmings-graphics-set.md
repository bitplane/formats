---
id: lemmings-graphics-set
name: "Lemmings graphics set (VGAGR and GROUND)"
also_known_as: ["vgagrX.dat", "groundXo.dat", "Lemmings DAT"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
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

# Lemmings graphics set (VGAGR and GROUND)

The scenery of Lemmings for DOS: pieces of ground, traps, doors and exits. Each style has two files with the same number. `vgagr0.dat` has the pictures, `ground0o.dat` tells where each picture lies, how big it is and which colours it has. Packed DAT files of the same kind hold the lemmings and the signs of the game.

## How to recognise it

Neither file has a signature. A `ground` file always has 1,056 bytes. A packed DAT file is a chain of sections, each with a 10-byte header: following the lengths in the headers has to end exactly at the end of the file.

## Versions and variants

| File | Content | Source |
|---|---|---|
| `vgagrX.dat` | packed, two sections: ground pieces, then objects | [document by ccexplore](https://www.camanis.net/lemmings/files/docs/lemmings_vgagrx_dat_groundxo_dat_file_format.txt) |
| `groundXo.dat` | sizes, places and colours, not packed | as above |
| `vgaspecX.dat` | one large picture; see [special picture](../l/lemmings-special-picture.md) | [document](https://www.camanis.net/lemmings/files/docs/lemmings_vgaspecx_dat_file_format.txt) |
| `main.dat` | packed, seven sections: walking lemmings, masks and digits, the skill panel, backgrounds and signs, purple letters, one unknown, the panel again with green letters | [document](https://www.camanis.net/lemmings/files/docs/lemmings_main_dat_file_format.txt) |

## What opens it

| Program | What it does |
|---|---|
| [Lemmings.ts](https://github.com/tomsoftware/Lemmings.ts) | an open rebuild of the game that reads the original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [vgagrX.dat and groundXo.dat file format](https://www.camanis.net/lemmings/files/docs/lemmings_vgagrx_dat_groundxo_dat_file_format.txt): every field
- [DAT file compression](https://www.camanis.net/lemmings/files/docs/lemmings_dat_file_format.txt): the packing
- Lemmings.ts: [`ground-reader.ts`](https://github.com/tomsoftware/Lemmings.ts/blob/10c7c8b9167258503d02589cf048e2d83a43dd0a/src/game/resources/lemmings/ground-reader.ts), [`palette-image.ts`](https://github.com/tomsoftware/Lemmings.ts/blob/10c7c8b9167258503d02589cf048e2d83a43dd0a/src/game/resources/lemmings/palette-image.ts), [`unpack-file-part.ts`](https://github.com/tomsoftware/Lemmings.ts/blob/10c7c8b9167258503d02589cf048e2d83a43dd0a/src/game/resources/file/unpack-file-part.ts) and [`file-container.ts`](https://github.com/tomsoftware/Lemmings.ts/blob/10c7c8b9167258503d02589cf048e2d83a43dd0a/src/game/resources/file/file-container.ts)

## Samples

- [Lemmings](https://archive.org/details/lemmings_original_ms-dos_201705): `lemmings.zip` has `vgagr0.dat` to `vgagr4.dat`, `ground0o.dat` to `ground4o.dat` and `main.dat`

## Original software

- [Lemmings](https://archive.org/details/lemmings_original_ms-dos_201705) (Psygnosis, DOS)
- [Lemmings, disk images](https://archive.org/details/000067-Lemmings) (DOS); the tracks with the copy protection are missing. There is [a second set](https://archive.org/details/001202-Lemmings)
- [Oh No! More Lemmings](https://archive.org/details/msdos_Oh_No_More_Lemmings_1992) (DOS)
- [Xmas Lemmings](https://archive.org/details/msdos_Xmas_Lemmings_1991) (1991, DOS)

None of them was opened for this page.

## Related formats

- [Lemmings special picture (VGASPEC)](../l/lemmings-special-picture.md): the large pictures of four levels
- [Lemmings 2 graphics](../l/lemmings-2-graphics.md): the second game, which works in another way

## Technical specification

### Sections of a DAT file

Numbers in these headers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of bits used in the last packed byte |
| 1 | 1 | checksum: all packed bytes joined with XOR |
| 2 | 2 | 0 |
| 4 | 2 | unpacked length |
| 6 | 2 | 0 |
| 8 | 2 | packed length, with these 10 bytes |

Both reading and writing go backwards. The reader starts at the last packed byte and takes its bits from the lowest up; the first bit read becomes the highest bit of a number. The writer starts at the end of the output.

| Bits | Meaning |
|---|---|
| `00`, 3 bits n | n + 1 bytes of 8 bits follow |
| `01`, 8 bits d | copy 2 bytes |
| `100`, 9 bits d | copy 3 bytes |
| `101`, 10 bits d | copy 4 bytes |
| `110`, 8 bits n, 12 bits d | copy n + 1 bytes |
| `111`, 8 bits n | n + 9 bytes of 8 bits follow |

A copy takes bytes from d + 1 places further back in the output, which means at a higher place because the output grows downwards. There is no window to fill; it ends when the unpacked length is reached.

### `groundXo.dat`

Numbers have the low byte first here.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 × 28 | objects |
| 448 | 64 × 8 | ground pieces |
| 960 | 3 × 8 | EGA colours, one byte each |
| 984 | 3 × 24 | VGA colours, red, green, blue from 0 to 63 |

An object:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | bit 0: the animation runs only when something sets it off |
| 2 | 1 | first frame |
| 3 | 1 | number of frames |
| 4 | 1 | width in pixels |
| 5 | 1 | height |
| 6 | 2 | bytes from one frame to the next |
| 8 | 2 | place of the mask, from the start of its frame |
| 10 | 4 | not known |
| 14 | 2 | left side of the area that sets it off, × 4 |
| 16 | 2 | top of that area, × 4 − 4 |
| 18 | 1 | width of that area, × 4 |
| 19 | 1 | height of that area, × 4 |
| 20 | 1 | what happens to the lemming |
| 21 | 2 | place of the first frame in the second section of `vgagr` |
| 23 | 2 | the frame for the preview of the level |
| 25 | 2 | not known |
| 27 | 1 | sound |

A ground piece has width and height (1 byte each), then 2 bytes each for the place of the picture and the place of its mask, both in the first section of `vgagr`, and 2 bytes of unknown meaning.

### Pictures

Pictures are stored by bit planes: first the whole lowest plane, then the next. In a byte the top bit is the left pixel, rows run from the top. Ground pieces have 3 planes, objects 4. The mask is one more plane; 1 is solid and 0 is clear.

The game sets colours 0 to 6 itself: (0,0,0), (16,16,56), (0,44,0), (60,52,52), (44,44,0), (60,8,8), (32,32,32), each from 0 to 63. Colour 7 is the same as colour 8. Colours 8 to 15 come from the `ground` file. Of its three VGA lists, Lemmings.ts uses the first for the ground, and the second and third for colours 0–7 and 8–15 of the objects.

The pictures in `main.dat` are made the same way, with 1 to 4 planes. The file has no table: their places, sizes and number of planes are fixed in the program, and the [document](https://www.camanis.net/lemmings/files/docs/lemmings_main_dat_file_format.txt) lists them.

## Open questions and notes

- The document on the graphics set contradicts itself once about which section holds the ground pieces. A later note in the DAT document says that they come first, and Lemmings.ts reads it like that.
- The names for the three lists of VGA colours differ between the document and Lemmings.ts.

## Sources

- <https://en.wikipedia.org/wiki/Lemmings_(video_game)>: year of the DOS version
- [vgagrX.dat and groundXo.dat file format](https://www.camanis.net/lemmings/files/docs/lemmings_vgagrx_dat_groundxo_dat_file_format.txt)
- [DAT file compression](https://www.camanis.net/lemmings/files/docs/lemmings_dat_file_format.txt)
- [`ground-reader.ts`](https://github.com/tomsoftware/Lemmings.ts/blob/10c7c8b9167258503d02589cf048e2d83a43dd0a/src/game/resources/lemmings/ground-reader.ts)
- [`palette-image.ts`](https://github.com/tomsoftware/Lemmings.ts/blob/10c7c8b9167258503d02589cf048e2d83a43dd0a/src/game/resources/lemmings/palette-image.ts)
- [`unpack-file-part.ts`](https://github.com/tomsoftware/Lemmings.ts/blob/10c7c8b9167258503d02589cf048e2d83a43dd0a/src/game/resources/file/unpack-file-part.ts)
- [`file-container.ts`](https://github.com/tomsoftware/Lemmings.ts/blob/10c7c8b9167258503d02589cf048e2d83a43dd0a/src/game/resources/file/file-container.ts)
