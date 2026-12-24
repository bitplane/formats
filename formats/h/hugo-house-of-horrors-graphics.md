---
id: hugo-house-of-horrors-graphics
name: "Hugo's House of Horrors graphics"
also_known_as: ["scenery.dat", "objects.dat", "uif.dat"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["art", "pix", "b", "o", "ob", "dat"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Gray Design Associates"]
first_released: "<=1990"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Hugo's House of Horrors graphics

Backgrounds, objects and overlay masks of the three Hugo adventures by David P. Gray: Hugo's House of Horrors (1990) and its two sequels, for MS-DOS and Windows. The pictures are PCX files, many of them joined in one file. The masks and the letters have layouts of their own.

## How to recognise it

The files are known by their names. The pictures inside start with the usual PCX mark, byte 10.

## Versions and variants

| Files | Game | What they hold |
|---|---|---|
| `.art` | first, MS-DOS | a background as one [PCX](../p/pcx.md) picture, 320 × 200 |
| `.b`, `.o`, `.ob` | first, MS-DOS | masks of a screen: boundaries, overlays, base of the overlays |
| `.pix` | first, MS-DOS | the frames of an object, several PCX pictures in a row |
| `scenery.dat` | second and third, and the first for Windows | backgrounds and masks of all screens |
| `scenery1.dat`, `scenery2.dat` | third, MS-DOS | the same in two files; screens from 20 on are in the second |
| `objects.dat` | the same games | frames of all objects |
| `uif.dat` | all, Windows | three fonts and pictures for the interface |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays all three games from their original files |
| [hhh_decomp](https://github.com/Ryzee119/hhh_decomp) | open rebuild of the first game's program; its README says it was made with help from AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hugo/file.cpp), with one file for each version of the games beside it ([`file_v1d.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hugo/file_v1d.cpp) to [`file_v3d.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hugo/file_v3d.cpp))
- hhh_decomp: [`unit2.c`](https://github.com/Ryzee119/hhh_decomp/blob/ae399993a1f3d532e4d07b350c6e8fe5531815fb/src/unit2.c) reads the first game's backgrounds and masks. It agrees with ScummVM on both.

## Samples

None recorded yet.

## Original software

Hugo's House of Horrors and its two sequels, for MS-DOS and Windows, by Gray Design Associates.

## Related formats

None known.

## Technical specification

All numbers are little-endian.

### Background

A PCX picture of 320 × 200 pixels in 16 colours: 128 bytes of header, then each row as four planes one after another. In objects colour 0 is clear.

### Masks

40 × 200 = 8,000 bytes, one bit for each pixel, highest bit at the left. In the first game they are plain. In `scenery.dat` they are packed with PackBits in the MS-DOS games, and plain in the first game for Windows. A size of 0 means an empty mask.

### `scenery.dat`

A table with 32 bytes for each screen, then the data:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 + 4 | place and size of the background |
| 8 | 4 + 4 | boundaries |
| 16 | 4 + 4 | overlays |
| 24 | 4 + 4 | base of the overlays |

### `objects.dat`

A table with a 32-bit place and a 32-bit size for each object. At that place are the object's PCX pictures, one after another.

### `uif.dat`

A table of entries with a 16-bit size and a 32-bit place: three fonts, then a PCX picture with parts of the interface.

**Font:** 2 bytes for height and width, then characters 1 to 127. Each has a byte for its height, a byte for its width, and rows of (width + 7) / 8 bytes, one bit per pixel. The left pixel is the highest bit; ScummVM turns the bits of each byte around when it loads them.

## Open questions and notes

- ScummVM keeps the palettes of the games in a file of its own, so the original place isn't known from it.
- hhh_decomp finds that the title screen of the first game uses Windows `.fon` files.

## Sources

- <https://wiki.scummvm.org/index.php/Hugo%27s_House_of_Horrors>
- <https://en.wikipedia.org/wiki/Hugo%27s_House_of_Horrors>
- [`file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hugo/file.cpp)
- [`file_v1d.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hugo/file_v1d.cpp)
- [`file_v3d.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hugo/file_v3d.cpp)
- [`unit2.c`](https://github.com/Ryzee119/hhh_decomp/blob/ae399993a1f3d532e4d07b350c6e8fe5531815fb/src/unit2.c)
