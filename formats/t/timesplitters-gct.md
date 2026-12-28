---
id: timesplitters-gct
name: "TimeSplitters texture (.gct, .raw)"
also_known_as: ["GCT"]
kinds: ["raster", "texture"]
extensions: ["gct", "raw"]
mime_types: []
platforms: ["PlayStation 2", "GameCube"]
developers: ["Free Radical Design"]
first_released: "<=2002"
date_basis: "sourced limit: the year of TimeSplitters 2, whose textures have this layout"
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

# TimeSplitters texture (.gct, .raw)

Textures of the shooters TimeSplitters 2 (2002) and TimeSplitters: Future Perfect by Free Radical Design. The PlayStation 2 files have a header of four numbers, 256 colours and 8-bit pixels. In Future Perfect they have the ending `.gct`; in TimeSplitters 2 they are called `textures/` with a number and `.raw`.

## How to recognise it

There is no signature. A PlayStation 2 file is 16 + 1,024 bytes long plus the pixels, and the third and fourth number are the width and height.

## Versions and variants

| Game and console | Layout |
|---|---|
| TimeSplitters 2, PlayStation 2 | 256 colours, pixels in plain order |
| Future Perfect, PlayStation 2 | 256 colours, pixels in the swizzled order of the console |
| GameCube | high byte first, 4 bits per pixel, probably DXT1; not solved |

## What opens it

| Program | What it does |
|---|---|
| [TS-ReSplit](https://github.com/GoomiiV2/TS-ReSplit) | loads the textures of TimeSplitters 2 for the PlayStation 2 into Unity |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the PlayStation 2 textures of Future Perfect |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TS-ReSplit, `TS2Texture.cs`](https://github.com/GoomiiV2/TS-ReSplit/blob/11205fe86c4ac131ec42b3523dc8f1f3c6e88c82/TS%20ReSplit/Assets/Scripts/TSLoader/TS2Texture.cs): the textures of TimeSplitters 2
- [Game Extractor, `Viewer_PAK_P5CK_2_GCT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_P5CK_2_GCT.java): the textures of Future Perfect and an attempt at the GameCube files

## Samples

None recorded yet.

## Original software

- [TimeSplitters 2](https://archive.org/details/time-splitters-2-europe-beta), PlayStation 2, test version for Europe
- [TimeSplitters: Future Perfect](https://archive.org/details/redump-id-126028), PlayStation 2, test version for Europe, 15 February 2005

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | a number for the texture in TS-ReSplit; 1, 3, 5 or 7 in Game Extractor |
| 4 | 4 | 1 or 2; Game Extractor thinks it is the number of sizes |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 1,024 | 256 colours: red, green, blue, opacity; an opacity of 127 or 128 is solid |
| 1,040 | width × height | pixels |

Palette places are changed as usual on the PlayStation 2: bits 3 and 4 of a pixel are exchanged before it is looked up, so the colours 8 to 15 and 16 to 23 of every 32 change places.

In Future Perfect the pixels are in swizzled order, and the bottom row comes first after they have been put in order.

## Open questions and notes

- The readers don't agree about the palette: TS-ReSplit exchanges the two bits, Game Extractor uses the colours in the order of the file. As they were written for different games, both may be right.
- Game Extractor's author notes that his reading of the GameCube files "doesn't work".

## Sources

- Date: [Wikipedia: TimeSplitters 2](https://en.wikipedia.org/wiki/TimeSplitters_2)
- [TS-ReSplit, `TS2Texture.cs`](https://github.com/GoomiiV2/TS-ReSplit/blob/11205fe86c4ac131ec42b3523dc8f1f3c6e88c82/TS%20ReSplit/Assets/Scripts/TSLoader/TS2Texture.cs)
- [Game Extractor, `Viewer_PAK_P5CK_2_GCT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_P5CK_2_GCT.java)
