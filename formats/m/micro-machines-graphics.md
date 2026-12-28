---
id: micro-machines-graphics
name: "Micro Machines graphics"
also_known_as: ["COMPRESS.PI0", "BITSFILE.PH0", "GFX1.GFX", "ROUND PR0", "ROUND VH0", "ROUND CT"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pi0", "pi1", "pi2", "pi3", "pi4", "pi5", "pi6", "pr0", "pr1", "pr2", "vh0", "ph0", "ct", "gfx"]
mime_types: []
platforms: ["DOS"]
developers: ["Big Red Software"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date"]
---

# Micro Machines graphics

The pictures of the DOS version of Micro Machines (1994), a racing game with toy cars. All have one byte per pixel and no header. Nearly all files are packed with a method of the game's own, and what is where in them is fixed in the program.

## How to recognise it

There is no signature. Go by the names of the files and by the unpacked sizes below. `GFX1.GFX` isn't packed and has 54,273 bytes.

## Versions and variants

| Files | Content | Palette |
|---|---|---|
| `COMPRESS.PI0` to `.PI6` | the menus: 17 sets of pictures and a map | `INTRO.PAL` |
| `BITSFILE.PH0` | what all races share: puffs, digits, signs, banners | that of the race |
| `ROUNDnBR.PR0`, `.PR1`, `.PR2` | pieces of the tracks, 16 × 16 | `ROUNDn.PAL` |
| `ROUNDnBR.VH0` | the cars, boats and helicopters | `ROUNDn.PAL` |
| `ROUNDnBR.CT` | no pixels: how blocks of 96 × 96 are built from the pieces | |
| `GFX1.GFX` | the maker's logo at the start | in `SM.EXE` |

*n* is the number of the round, 1 to 9. Rounds 5, 7 and 8 have no `.PR2`.

## What opens it

| Program | What it does |
|---|---|
| [re-micro-machines](https://github.com/VorticonCmdr/re-micro-machines) (a remake for the browser, made with the help of AI: its commits name Claude as co-author) | reads the files; its viewer and editor show them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki, by the maker of re-micro-machines: [Asset Arena](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Asset_Arena_Format) (menus), [BITSFILE](https://moddingwiki.shikadi.net/wiki/Micro_Machines_BITSFILE_Format), [Tileset](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Tileset_Format), [Vehicle](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Vehicle_Format), [Meta-tile](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Meta-tile_Format) (`.CT`), [Logo](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Logo_Format) and [Compression](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Compression)
- re-micro-machines' notes on the [menus and the packing](https://github.com/VorticonCmdr/re-micro-machines/blob/59cac5ea6746fc6e18e12d502cd0559cbf3977b3/docs/asset-arena-and-lz.md) and on the [tracks](https://github.com/VorticonCmdr/re-micro-machines/blob/59cac5ea6746fc6e18e12d502cd0559cbf3977b3/docs/track-graphics.md)

## Samples

- All kinds of files, in the folder `MicroMac` of `Micro_Machines_1994.zip`, a [copy of the game](https://archive.org/details/msdos_Micro_Machines_1994)

## Original software

Micro Machines for DOS by Big Red Software, published by Codemasters.
- [The game](https://archive.org/details/msdos_Micro_Machines_1994) and an [image of its floppy disk](https://archive.org/details/micro-machines)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are little-endian. A pixel is one byte, stored row by row. Colour 0 is clear in the menus, the shared file and the cars; the pieces of the tracks and the logo have no clear parts. The `.PAL` files are [VGA palettes](https://moddingwiki.shikadi.net/wiki/VGA_Palette): 256 colours with a byte each for red, green and blue, 0 to 63.

**Packing.** A file starts at once with packed data. A control byte is read from its top bit down. A clear bit stands for one byte to copy; a set bit for a code:

| Code (hex) | Meaning |
|---|---|
| 00–0E | copy the next code + 8 bytes; another code follows without a control bit |
| 0F, *b* | the same with *b* + 30 bytes. If *b* is FF, the length follows as 2 bytes |
| 10–1E | repeat the last byte, code − 14 (decimal) times |
| 1F, *b* | repeat the last byte *b* + 17 times |
| 20–4F, *b* | copy (low 4 bits of the code) + 3 bytes from *d* + 2 bytes before the end. *d* is *b* plus 256 × bits 4 and 5 of (code − 20 hex) |
| 50–5E, *b*, *c* | copy *c* + 4 bytes from *d* + 1 bytes before the end. *d* is *b* plus 256 × the low 4 bits of the code |
| 5F, *a*, *b*, *c* | the same, with *a* in place of the low 4 bits |
| 60–6F, *b* | copy code − 93 (decimal) bytes backwards, from *b* + 1 bytes before the end: each next byte comes from one place earlier |
| 70–7E | go on counting up from the last byte, code − 110 (decimal) times |
| 7F, *b* | the same, *b* + 2 times |
| 80–FE | copy *n* = bits 5 and 6 + 2 bytes, from (low 5 bits + *n*) bytes before the end |
| FF | end |

A distance of 1 is the last byte written, and a copy can run into the bytes that it makes. Files that belong together (`.PI0` to `.PI6`, `.PR0` to `.PR2`) are unpacked one by one and joined; all but the last give 49,152 bytes.

**Menus.** Joined they have 335,872 bytes. All pictures of a set follow each other.

| Offset (hex) | Set | Pictures |
|---|---|---|
| 00000 | `FCHAPPY`, faces | 22 of 48 × 48 |
| 0C600 | `FCSAD` | 22 of 48 × 48 |
| 18C00 | `FCFROWN` | 11 of 48 × 48 |
| 1EF00 | `FCNORMAL` | 14 of 48 × 48 |
| 26D00 | `THUMB`, hands | 3 of 48 × 32 |
| 27F00 | `MINATURE`, small cars | 38 of 32 × 16 |
| 2CB00 | `BADGE` | 1 of 72 × 32 |
| 2D400 | `CASE`, pieces of the display case | 100 of 8 × 8 |
| 2ED00 | `CASE.MAP` | columns, rows (1 byte each: 32 and 21), then the numbers of the pieces |
| 2EFB0 | `CUP` | 10 strips of 96 × 8 that make one picture |
| 30D70 | `INTRO` | 9 of 96 × 64 |
| 3E570 | `WORDS` | 3 of 96 × 16 |
| 3F770 | `SELGAM` | 6 of 96 × 64 |
| 48780 | `LOGO` | 1 of 248 × 96 |
| 4E480 | `NOS`, numbers | 4 of 24 × 32 |
| 4F080 | `FONT1` | 38 of 8 × 8 |
| 4FA00 | `FONT2` | 38 of 8 × 16 |
| 51630 | `FRAME`, corners | 4 of 8 × 8 |

**`BITSFILE.PH0`.** 26,048 bytes when unpacked:

| Offset (hex) | Pictures |
|---|---|
| 0000 | 24 of 8 × 8: puffs |
| 0600 | 5 of 24 × 24: a car that vanishes or comes back |
| 1140 | 1 of 24 × 24, not used |
| 1380 | 1 of 16 × 16: warning sign |
| 1480 | 11 of 8 × 16: digits and a colon |
| 1A00, 1B00, 1C00 | 1 of 16 × 16 each: red light, blue light, flag |
| 1D00 | 4 of 16 × 8: places 1 to 4 |
| 1F00 | 5 of 32 × 32: splash |
| 3300 | 5 of 8 × 8: shots |
| 3440 | 6 of 88 × 24: banners |

**Tracks.** The joined `.PR` files are a list of pieces of 16 × 16 pixels, 256 bytes each. In a `.CT` file each block is 72 bytes: 6 rows of 6 numbers, 2 bytes each, of pieces.

**Cars.** In rounds 1 to 8, 9 pictures of 24 × 24 show a car from facing up to facing right; the game mirrors them for the other directions. 12 more of the same size show crashes and falls. In round 8 the first 5,120 bytes of that second part are also 5 rotors of 32 × 32. In round 9 there are 9 and 5 pictures of 40 × 40.

**`GFX1.GFX`.** 4 bytes that aren't read (00 01 6B EC), then the pictures: 29 letters of 32 × 32 from offset 4 on, 4 pictures of 64 × 48 at 7800, 8400, 9000 and 9C00 (hex), a banner of 176 × 36 at A804 and one of 176 × 26 at C174. The palette is in `SM.EXE` at 56C.

## Open questions and notes

- The wiki pages and the remake are by the same person. No other reader was found.
- Versions of the game for other computers weren't looked into.

## Sources

- [ModdingWiki: Micro Machines](https://moddingwiki.shikadi.net/wiki/Micro_Machines) (year and makers of the DOS version)
- [Asset Arena](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Asset_Arena_Format)
- [BITSFILE](https://moddingwiki.shikadi.net/wiki/Micro_Machines_BITSFILE_Format)
- [Tileset](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Tileset_Format)
- [Vehicle](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Vehicle_Format)
- [Meta-tile](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Meta-tile_Format)
- [Logo](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Logo_Format)
- [Compression](https://moddingwiki.shikadi.net/wiki/Micro_Machines_Compression)
- [menus and the packing](https://github.com/VorticonCmdr/re-micro-machines/blob/59cac5ea6746fc6e18e12d502cd0559cbf3977b3/docs/asset-arena-and-lz.md)
- [tracks](https://github.com/VorticonCmdr/re-micro-machines/blob/59cac5ea6746fc6e18e12d502cd0559cbf3977b3/docs/track-graphics.md)
