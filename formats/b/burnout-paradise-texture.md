---
id: burnout-paradise-texture
name: "Burnout Paradise texture"
also_known_as: []
kinds: ["texture"]
extensions: []
mime_types: []
platforms: ["Windows", "PlayStation 3", "Xbox 360"]
developers: ["Criterion Games"]
first_released: "<=2008"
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

# Burnout Paradise texture

Textures of the racing game Burnout Paradise. A texture has two parts in the game's bundles: a small header, which differs from machine to machine, and the pixels.

## How to recognise it

There is no signature. In the first Windows version the letters `DXT1` or `DXT5` are at offset 16 of the header, after 12 zeroes.

## Versions and variants

| Machine | Length of the header | Kind of pixels | Width, height |
|---|---|---|---|
| Windows, first version | 32 | offset 16 | 20, 22 |
| Windows, 64 bits | 48 | 28 | 32, 34 |
| Remastered, 32 bits | 64 | 28 | 36, 38 |
| Remastered, 64 bits | 96 | 44 | 52, 54 |
| PlayStation 3 | not given | 0 | 8, 10, the high byte first |
| Xbox 360 | not given | in the words from offset 28 on | in the same words |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archives and shows these pictures |
| [Bundle Manager](https://github.com/BurnoutHints/Bundle-Manager) | shows, exports and replaces textures of the versions for computers and consoles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_BUNDLE_BND2_2_DXT_DXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BUNDLE_BND2_2_DXT_DXT.java)
- Bundle Manager: [`GameImage.cs`](https://github.com/BurnoutHints/Bundle-Manager/blob/aab6eb3d6a669d2a2543115d66d2b39c1dc67bdf/BurnoutImage/GameImage.cs)

## Samples

None recorded yet.

## Original software

- [Burnout Paradise: The Ultimate Box](https://archive.org/details/burnoutparadisetheultimatebox_eavaluegames_2009_pc), Criterion Games, February 2009, for Windows
- [Burnout Paradise, disc for reviewers](https://archive.org/details/burnout-paradise-20071128-x360.7z), 28 November 2007, for the Xbox 360

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first unless the text says something else. Width and height have 2 bytes each.

**Windows, first version:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | 0 |
| 12 | 2 | 1 |
| 14 | 2 | not known |
| 16 | 4 | kind of pixels |
| 20 | 2 | width |
| 22 | 2 | height |
| 24 | 1 | 1, the depth |
| 25 | 1 | number of sizes |
| 26 | 1 | 1 for a texture with six sides |
| 27 | 1 | flags |
| 28 | 4 | 0 |

The kind is `DXT1`, `DXT5`, 21 (blue, green, red, opacity) or 32 (red, green, blue, opacity). These are the numbers of Direct3D 9. The sides of a cube start at multiples of 128 bytes.

**Remastered.** The kind is a DXGI number: 28 red, green, blue, opacity; 87 blue, green, red, opacity; 71 DXT1; 77 DXT5; 98 BC7. The number of sizes is a byte 9 places after the width.

**PlayStation 3.** The first byte, without bits 5 and 6, is the kind: 85 (hexadecimal) for opacity, red, green, blue; 86 DXT1; 88 DXT5. The second byte is the number of sizes. The pixels can be in the order of the graphics chip's memory.

**Xbox 360.** Six words of 4 bytes, the high byte first, start at offset 28. They are the settings for the console's graphics chip:

| Word | Bits | Meaning |
|---|---|---|
| 0 | 31 | the pixels are in tiles |
| 0 | 22 to 30 | length of a row, in units of 32 pixels |
| 1 | 0 to 5 | kind: 6 for 4 bytes per pixel, 18 DXT1, 20 DXT5 |
| 1 | 6, 7 | how the bytes are exchanged: 1 in pairs, 2 in groups of four, 3 pairs in groups of four |
| 2 | 0 to 12 | width, less 1 |
| 2 | 13 to 25 | height, less 1 |
| 3 | 1 to 12 | order of the channels |
| 5 | 11 | the small sizes share one tile |

## Open questions and notes

- For kind 21, Game Extractor reads red first and turns the opacity around (255 minus the value). Bundle Manager reads blue first and leaves the opacity as it is, which is what the number means in Direct3D.

## Sources

- Date: <https://en.wikipedia.org/wiki/Burnout_Paradise>
- [`Viewer_BUNDLE_BND2_2_DXT_DXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BUNDLE_BND2_2_DXT_DXT.java)
- [`GameImage.cs`](https://github.com/BurnoutHints/Bundle-Manager/blob/aab6eb3d6a669d2a2543115d66d2b39c1dc67bdf/BurnoutImage/GameImage.cs)
