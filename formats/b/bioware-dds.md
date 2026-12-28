---
id: bioware-dds
name: "BioWare DDS texture (Neverwinter Nights)"
also_known_as: ["BioWare DDS", "Neverwinter Nights DDS"]
kinds: ["texture"]
extensions: ["dds"]
mime_types: []
platforms: ["Windows"]
developers: ["BioWare"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the game"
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

# BioWare DDS texture (Neverwinter Nights)

Textures of the game Neverwinter Nights. The files have the ending `.dds` like the usual [DirectDraw Surface](../d/directdraw-surface.md) and hold the same blocks, but they have their own short header. So ordinary viewers can't open them.

## How to recognise it

There is no signature. A usual DDS file starts with `DDS `. This one starts with the width. The number at offset 8 is 3 or 4, and the number at 12 is half of width × height or all of it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures in the archives of the game |
| [xoreos](https://github.com/xoreos/xoreos) | an open engine for the games of BioWare; reads all sizes of the picture |
| [rollnw](https://github.com/jd28/rollnw) | a library for Neverwinter Nights; reads the largest size. Parts of its code are marked as made with AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ERF_ERFV10_DDS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ERF_ERFV10_DDS.java)
- xoreos: [`dds.cpp`](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/images/dds.cpp)
- rollnw: [`Image.cpp`](https://github.com/jd28/rollnw/blob/926e23c607422aec92ea51c9ed1355c0c89ae542/lib/nw/formats/Image.cpp)

## Samples

None recorded yet.

## Original software

- [Neverwinter Nights](https://archive.org/details/Nova_NeverwinterNightsRev1_USA), BioWare, three discs, for Windows

It was not opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the usual file with this ending
- [BioWare TPC textures](../b/bioware-tpc.md): another texture format of BioWare

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width, a power of 2 |
| 4 | 4 | height, a power of 2 |
| 8 | 4 | 3 for DXT1, 4 for DXT5 |
| 12 | 4 | length of the largest size: width × height ÷ 2 for DXT1, width × height for DXT5 |
| 16 | 4 | not known; a number with a fraction, says xoreos |
| 20 | | the blocks: the largest size, then the smaller ones, each half as wide and high |

The header doesn't say how many sizes there are. xoreos goes on as long as a whole size fits into the rest of the file.

## Open questions and notes

- Game Extractor turns the picture upside down after reading, so the bottom row comes first. xoreos and rollnw keep the order of the file.
- xoreos refuses a side that isn't a power of 2 or is 32,768 or more.

## Sources

- Date: <https://en.wikipedia.org/wiki/Neverwinter_Nights_%282002_video_game%29>
- [`Viewer_ERF_ERFV10_DDS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ERF_ERFV10_DDS.java)
- [`dds.cpp`](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/images/dds.cpp)
- [`Image.cpp`](https://github.com/jd28/rollnw/blob/926e23c607422aec92ea51c9ed1355c0c89ae542/lib/nw/formats/Image.cpp)
