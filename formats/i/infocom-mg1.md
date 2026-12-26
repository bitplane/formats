---
id: infocom-mg1
name: "Infocom picture file (MG1, EG1, CG1)"
also_known_as: ["MG1", "EG1", "CG1", "Infocom V6 graphics"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["mg1", "eg1", "eg2", "cg1"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Infocom"]
first_released: "<=1988"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Infocom picture file (MG1, EG1, CG1)

The pictures of Infocom's text adventures with graphics: Zork Zero, Arthur, Shogun and Journey. One file holds all pictures of a game for one graphics card: MG1 for MCGA and VGA, EG1 and EG2 for EGA, CG1 for CGA. Each picture has a number, and the pixels are packed with the LZW of GIF.

## How to recognise it

There is no signature. The first byte is the number of the part, and byte 8 is the size of an entry in the list, between 8 and 14. The list starts at byte 16. The file has the name of the game.

## Versions and variants

| Ending | Card | Notes |
|---|---|---|
| `.mg1` | MCGA, VGA | 320×200, entries of 14 bytes with a palette for each picture |
| `.eg1`, `.eg2` | EGA | in two parts for Arthur and Journey; 640×200 |
| `.cg1` | CGA | two colours; 640×200 |

## What opens it

| Program | What it does |
|---|---|
| pix2gif, in [ztools](https://github.com/erkyrath/ztools) | Mark Howell's tool from 1992, turns MG1 and EG1 files into GIF |
| [ScummVM](https://www.scummvm.org/) | shows the MG1 pictures in the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- pix2gif: [`pix2gif.c`](https://github.com/erkyrath/ztools/blob/bf6a621831177af290af7e1c5ac72998016e2ccf/pix2gif.c) and [`pix2gif.h`](https://github.com/erkyrath/ztools/blob/bf6a621831177af290af7e1c5ac72998016e2ccf/pix2gif.h), with the header and both kinds of entry
- ScummVM: [`pics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/zcode/pics.cpp) and [`pics_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/zcode/pics_decoder.cpp)
- [Header info from old-style Infocom graphics](https://intfiction.org/t/header-info-from-old-style-infocom-graphics/41691): the fields of the header, and the sizes for EGA and CGA
- Kevin Bracey, [Blorb extension for Infocom's games](https://ifarchive.org/if-archive/infocom/z-machine/blorb-infocom-extension.txt): how the games use the palettes and the empty pictures

## Samples

- The IF Archive has the files of the games: [MCGA](https://ifarchive.org/indexes/if-archive/infocom/media/mcga/), [EGA](https://ifarchive.org/indexes/if-archive/infocom/media/ega/) and [CGA](https://ifarchive.org/indexes/if-archive/infocom/media/cga/)

## Original software

Zork Zero, Arthur, Shogun and Journey for MS-DOS.

## Related formats

- [GIF](../g/gif.md), for the packing

## Technical specification

Numbers are little-endian, except the places in the list.

### Header, 16 bytes

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of the part |
| 1 | 1 | flags |
| 2 | 2 | meaning not known |
| 4 | 2 | number of pictures |
| 6 | 2 | meaning not known |
| 8 | 1 | size of an entry in the list: 14 with a palette, less without |
| 9 | 1 | meaning not known |
| 10 | 2 | checksum |
| 12 | 2 | meaning not known |
| 14 | 2 | version |

### List of pictures

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of the picture |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 2 | flags: bit 0 = one colour is clear, and its number is in the top 4 bits |
| 8 | 3 | place of the data, big-endian; 0 = no pixels |
| 11 | 3 | place of the palette, big-endian; 0 = none (only in entries of 14 bytes) |

An entry of 12 bytes has one filler byte in place of the palette. A picture without pixels is only a rectangle with a size, which the games use to lay out the screen.

### Palette

One byte with the number of colours, then red, green and blue for each. The first of them is colour 2; colours 0 and 1 are the background and the text of the window. A picture without a palette uses the one that is active. For EGA files pix2gif uses the 16 usual EGA colours.

### Pixels

LZW as in [GIF](../g/gif.md), for pixels of 8 bits: codes of 9 to 12 bits, lowest bit first, code 256 clears the table and 257 ends the data. The codes follow without the blocks of GIF. The result is one byte per pixel, row by row from the top.

## Open questions and notes

- pix2gif takes no more than 14 colours from a palette and names some pictures of Arthur as faulty.
- ScummVM reads only the MG1 files.
- The CGA files aren't covered by either reader, so their pixels aren't described here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Zork_Zero> (first released in October 1988, for the Macintosh)
- [`pix2gif.c`](https://github.com/erkyrath/ztools/blob/bf6a621831177af290af7e1c5ac72998016e2ccf/pix2gif.c)
- [`pix2gif.h`](https://github.com/erkyrath/ztools/blob/bf6a621831177af290af7e1c5ac72998016e2ccf/pix2gif.h)
- [`pics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/zcode/pics.cpp)
- [`pics_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/zcode/pics_decoder.cpp)
- [Header info from old-style Infocom graphics](https://intfiction.org/t/header-info-from-old-style-infocom-graphics/41691)
- [Blorb extension for Infocom's games](https://ifarchive.org/if-archive/infocom/z-machine/blorb-infocom-extension.txt)
