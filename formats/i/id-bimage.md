---
id: id-bimage
name: "id Tech binary image"
also_known_as: ["BIMAGE", "BIM", "MIB"]
kinds: ["raster", "texture"]
extensions: ["bimage"]
mime_types: []
platforms: ["Windows"]
developers: ["id Software"]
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
needs: ["samples", "date"]
---

# id Tech binary image

The textures of Doom 3: BFG Edition, ready for the graphics card. Its source is public, so this version is fully known. RAGE and The Evil Within use other versions with the same ending.

## How to recognise it

In Doom 3: BFG Edition the four bytes at offset 8 are `0A 4D 49 42`: the version 10 and the letters `MIB`. The Evil Within has the version 9 at the same place. RAGE has no such mark.

## Versions and variants

| Game | Mark | Numbers |
|---|---|---|
| Doom 3: BFG Edition | version 10, `MIB` | high byte first |
| The Evil Within | version 9, `MIB` | high byte first |
| RAGE | none | high byte first, the pixel format low byte first |

## What opens it

| Program | What it does |
|---|---|
| [Doom 3: BFG Edition](https://github.com/id-Software/DOOM-3-BFG) | the game's own source reads and writes the files |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the largest level for all three games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Doom 3: BFG Edition, `BinaryImageData.h`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/BinaryImageData.h): the two headers
- [Doom 3: BFG Edition, `BinaryImage.cpp`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/BinaryImage.cpp): reading, writing and the sizes of the levels
- [Doom 3: BFG Edition, `ImageOpts.h`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/ImageOpts.h): the numbers of the formats
- [Game Extractor, `Viewer_RESOURCES_BIMAGE_MIB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_BIMAGE_MIB.java): Doom 3: BFG Edition
- [Game Extractor, `Viewer_RESOURCES_2_BIMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_2_BIMAGE.java): RAGE
- [Game Extractor, `Viewer_TANGORESOURCE_BIMAGE_MIB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TANGORESOURCE_BIMAGE_MIB.java): The Evil Within

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT blocks

## Technical specification

**Doom 3: BFG Edition.** All numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | time of the source file |
| 8 | 4 | `0A 4D 49 42` |
| 12 | 4 | 1 = flat texture, 2 = the six faces of a cube |
| 16 | 4 | pixel format |
| 20 | 4 | how the colours are stored |
| 24 | 4 | width |
| 28 | 4 | height |
| 32 | 4 | number of levels |
| 36 | | the pictures |

Each picture has five numbers of 4 bytes before its data: level, face, width, height and length of the data. There is one picture for each level and each face.

| Format | Pixels |
|---|---|
| 1 | 32 bits with opacity |
| 2 | 32 bits without opacity |
| 3 | opacity only |
| 4 | brightness and opacity, 16 bits |
| 5 | brightness, 8 bits |
| 6 | the same 8 bits for brightness and opacity |
| 7 | DXT1 |
| 8 | DXT5 |
| 9 | depth |
| 10 | 16 bits, one value |
| 11 | 32 bits, two values |
| 12 | 16 bits, RGB565 |

| Colours | Meaning |
|---|---|
| 0 | as they are |
| 1 | normal map in DXT5 |
| 2 | brightness and two colour differences (YCoCg) in DXT5 |
| 3 | the opacity is stored as green |

In DXT formats the picture is filled up to a multiple of 4 in both directions, but its header keeps the true size. In a cube all levels of one face come before the next face.

**RAGE**, as Game Extractor reads it:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | not known |
| 12 | 4 | width |
| 16 | 4 | height |
| 20 | 4 | number of levels |
| 24 | 8 | not known |
| 32 | 4 | pixel format, low byte first |
| 36 | 6 | not known |
| 42 | 20 | the five numbers of the first picture |
| 62 | | pixels |

**The Evil Within**, as Game Extractor reads it: width at 16, height at 20, number of levels at 24, pixel format at 33, pixels at 66.

In both, format 10 is DXT1 and 11 is DXT5. 8 is one byte per pixel; in RAGE 5 is the same and 3 is blue, green, red, opacity.

## Open questions and notes

- Pictures with a special way to store colours look wrong in a reader that ignores this number: a normal map keeps one direction in the opacity.

## Sources

- Date: no source
- [Doom 3: BFG Edition, `BinaryImageData.h`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/BinaryImageData.h)
- [Doom 3: BFG Edition, `BinaryImage.cpp`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/BinaryImage.cpp)
- [Doom 3: BFG Edition, `ImageOpts.h`](https://github.com/id-Software/DOOM-3-BFG/blob/8aef31523b2b259a28e1cfeb4b27481d4b40a289/neo/renderer/ImageOpts.h)
- [Game Extractor, `Viewer_RESOURCES_BIMAGE_MIB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_BIMAGE_MIB.java)
- [Game Extractor, `Viewer_RESOURCES_2_BIMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RESOURCES_2_BIMAGE.java)
- [Game Extractor, `Viewer_TANGORESOURCE_BIMAGE_MIB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TANGORESOURCE_BIMAGE_MIB.java)
