---
id: ascaron-aim
name: "Ascaron image (AIM)"
also_known_as: ["AIMRES", "Ascaron Image Resource"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["aim"]
mime_types: []
platforms: ["Windows"]
developers: ["Ascaron Entertainment"]
first_released: "<=2003"
date_basis: "sourced limit: a disc of Patrician III, one of the games that use it"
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

# Ascaron image (AIM)

Pictures from games by the German firm Ascaron: Patrician III, Port Royale 2 and Darkstar One. Darkstar One uses them for symbols, mouse pointers, backgrounds and the parts of its screens. A large picture is cut into tiles.

## How to recognise it

The file begins with `AIMRES2.00` and six zero bytes. In most files `TILEDIM` follows at offset 0x14, and the kind of pixels, for example `IMTC32`, at 0x28. An older note names files with `MIPMCONT` in place of `TILEDIM`.

## Versions and variants

Only version 2.00 is known. The mark in front of each tile says how its pixels are stored:

| Mark | Pixels |
|---|---|
| `IMTC24`, `IMTC32` | plain, 24 or 32 bits |
| `IMHC565`, `IMHC1555`, `IMHC4444` | plain, 16 bits |
| `IMPAL8` with `BGRAPAL8` | 256 colours with a palette |
| `IMDXT1`, `IMDXT3`, `IMDXT5` | S3TC blocks |
| `IMJPG24`, `IMJPG24A`, `IMJPG32` | JPEG, the last two with transparency stored apart |
| `BMPRES`, `JPGRES`, `TGARES` | a whole BMP, JPEG or TGA file |
| `IMSL` and a kind of pixel, for example `IMSLD32` or `IMSLDXT1` | the same kinds, packed with Ascaron's own method, SLD |

Of these, `IMTC32`, `IMSLD32`, `IMSLDXT1`, `BMPRES` and `IMJPG24A` were seen in Darkstar One. `IMSLDXT5` is in the other two games.

## What opens it

| Program | What it does |
|---|---|
| [Darkstar One modding suite](https://github.com/SupremeVoid/darkstar-one-modding-suite/blob/ff9a9dd32861ed9d68886863fe226b9d760014d6/cli/cli_aim.md) (Python, MIT) | `aim2png.py` turns the pictures into PNG, `png2aim.py` writes them back as `IMTC32` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Ascaron .aim image format, version 1.8](https://github.com/SupremeVoid/darkstar-one-modding-suite/blob/ff9a9dd32861ed9d68886863fe226b9d760014d6/specs/aim.md): a full description, with the packing method
- [Topic of 2006 in the XeNTaX forum](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/.AIM%20Image%20format_1978.md), saved copy: first findings on the format

## Samples

In the collection [glepore70/pronom-research](https://github.com/glepore70/pronom-research/tree/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/a/aim), folder `aim`, among others:

- [Background_BlaugrauBL.aim](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/a/aim/Background_BlaugrauBL.aim) (164 bytes)
- [SidequestSymbol.aim](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/a/aim/SidequestSymbol.aim) (185 bytes), packed with SLD
- [MissionSymbol.aim](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/a/aim/MissionSymbol.aim) (1,124 bytes), not packed
- [TexPage_1_7.aim](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/a/aim/TexPage_1_7.aim) (1,267 bytes)

## Original software

- [Patrician III](https://archive.org/details/patrician-iii) (2003) for Windows
- [Port Royale 2](https://archive.org/details/port-royale-2_202510) (2004) for Windows, the edition for Scandinavia
- [DarkStar One](https://archive.org/details/darkstar_one_pc) (2006) for Windows, the Polish edition

## Related formats

- [SKS video (Ascaron)](../a/ascaron-sks.md): films of the same firm
- [DDS](../d/directdraw-surface.md): the usual file for S3TC blocks

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | `AIMRES2.00` and six zero bytes |
| 0x10 | 4 | 18 in nearly every file; not explained |
| 0x14 | 8 | `TILEDIM` and a space |
| 0x1C | 4 | 8, the size of the next two numbers |
| 0x20 | 4 | number of tiles |
| 0x24 | 4 | 0 |
| 0x28 | | the tiles, one after another |

A side of the picture is cut every 256 pixels, and what remains is filled up to the next power of two. The tiles go from top to bottom, then to the next column.

A tile of the kind `IMTC32`:

| Offset in the tile | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `IMTC32` and two spaces |
| 0x08 | 4 | bytes per pixel, 4 |
| 0x0C | 4 | bytes per row |
| 0x10 | 4 | 0 |
| 0x14 | 4 | size of the pixels in bytes |
| 0x18 | | pixels: blue, green, red, transparency |
| after them | 8 | width and height of the tile |

After the last tile come the true width and height of the picture, 4 bytes each. In most files the number 16 and a block of 16 bytes that starts with `IHHW` follow. Everything outside the true size is filling.

SLD is a packing method of the LZ77 family without an entropy coder. The [description](https://github.com/SupremeVoid/darkstar-one-modding-suite/blob/ff9a9dd32861ed9d68886863fe226b9d760014d6/specs/aim.md) has all its tables, and the layout of the other kinds of tile.

## Open questions and notes

- The number at 0x10 and the three numbers after `IHHW` are not explained.
- The description was made from files of Darkstar One. Whether files of the two older games differ was not checked.

## Sources

- Date: [disc of Patrician III](https://archive.org/details/patrician-iii), dated 2003
- [The Ascaron .aim image format, version 1.8](https://github.com/SupremeVoid/darkstar-one-modding-suite/blob/ff9a9dd32861ed9d68886863fe226b9d760014d6/specs/aim.md)
- [Tools for .aim](https://github.com/SupremeVoid/darkstar-one-modding-suite/blob/ff9a9dd32861ed9d68886863fe226b9d760014d6/cli/cli_aim.md)
- [Topic in the XeNTaX forum, saved copy](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/.AIM%20Image%20format_1978.md)
- [Notes in pronom-research](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/a/aim/PRONOM_README.txt)
