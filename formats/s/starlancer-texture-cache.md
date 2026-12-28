---
id: starlancer-texture-cache
name: "StarLancer texture cache"
also_known_as: ["tcachehw.dat", "tcachesw.dat"]
kinds: ["texture"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows"]
developers: ["Warthog Games", "Digital Anvil"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# StarLancer texture cache

Two files beside the game StarLancer that hold all textures of its models, already changed for the graphics card. `tcachehw.dat` is for graphics cards, `tcachesw.dat` for drawing without one.

## How to recognise it

The first number is 102. The files have the names above.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |
| [OpenReliant](https://github.com/OpenReliant/openreliant) | a new engine for the game; its documentation describes the format in detail (the repository has files with instructions for AI tools) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAT_124_DATTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_124_DATTEX.java) and [`Plugin_DAT_124`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_124.java)
- OpenReliant: [`tcache.md`](https://github.com/OpenReliant/openreliant/blob/640467c615bc164965a5e6fb4a9c5b41e1c89bba/docs/formats/tcache.md)

## Samples

The full game, as linked below, has both files in its folder `Starlancer`: `TCACHEHW.DAT` (26,081,372 bytes) and `TCACHESW.DAT` (28,489,820 bytes), both of 6 April 2000.

## Original software

- [StarLancer](https://archive.org/details/starlancer_202511): the full game, with both files unpacked
- [StarLancer, USA](https://archive.org/details/StarLancerUSA): images of both discs
- [StarLancer demo](https://archive.org/details/sldemo): 2000

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the documentation of OpenReliant, compared with Game Extractor. Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 102, the version |
| 4 | 4 | number of textures |
| 8 | 4 | end of the pixels |
| 12 | 240,000 | room for 1,000 entries of 240 bytes |
| 240,012 | | the pixels |

**Entry:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | description of the pixels |
| 64 | 8 | width and height |
| 72 | 32 | name, ended by a zero |
| 104 | 4 | number of the entry, from 0 |
| 108 | 4 | not used in the file |
| 112 | 4 | flags: 1 opacity, 2 smaller sizes, 4 colour numbers of 8 bits |
| 116 | 4 | number of sizes |
| 120 | 8 | width and height again |
| 128 | 64 | description of the pixels again |
| 192 | 28 | not used in the file |
| 220 | 4 | 200.0 as a floating-point number, not known |
| 224 | 4 | place of the pixels in the file |
| 228 | 8 | brightness and contrast, as floating-point numbers |
| 236 | 4 | not used in the file |

**Description of the pixels:** the bytes per pixel, the number in the palette, 8 bytes not described, and 12 bytes each for red, green, blue and opacity: the mask of its bits, how far to shift them to the right, and how many bits are missing to 8. Three kinds are in use:

| Pixels | Meaning |
|---|---|
| 1 byte | number of a colour |
| 2 bytes | number of a colour, then opacity |
| 2 bytes | blue in bits 0 to 4, green in 5 to 10, red in 11 to 15 |

The largest size comes first, down to a shorter side of 2 pixels. Without the flag 2 there is only one size, whatever the number of sizes says. The top row comes first.

The palettes aren't in these files. They are those of TGA files in the game's archive `resource.hog`: `palette.tga` for graphics cards, `softpal.tga` for the other file, and `palette3.tga` for a few textures of one screen.

## Open questions and notes

- Game Extractor reads the kind from the number at 128, which is the number of bytes: 1 for colour numbers and 2 for 16-bit colours. So it shows textures with colour number and opacity wrongly.
- The Dreamcast version of the game has a file with the same header and other entries.

## Sources

- Date: <https://en.wikipedia.org/wiki/StarLancer>
- [`Viewer_DAT_124_DATTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_124_DATTEX.java)
- [`Plugin_DAT_124`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_124.java)
- [`tcache.md`](https://github.com/OpenReliant/openreliant/blob/640467c615bc164965a5e6fb4a9c5b41e1c89bba/docs/formats/tcache.md)
- Date and maker: <https://en.wikipedia.org/wiki/Starlancer>
