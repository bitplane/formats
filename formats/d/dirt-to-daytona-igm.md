---
id: dirt-to-daytona-igm
name: "Dirt to Daytona IGM texture"
also_known_as: ["!IGM"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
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
needs: ["date", "developer", "samples", "original software", "specification"]
---

# Dirt to Daytona IGM texture

Textures of the racing game NASCAR: Dirt to Daytona. The name comes from the first letters, "MGI!" when read backwards. Test Drive: Eve of Destruction, by the same company, has the same header without these letters.

## How to recognise it

The file starts with `!IGM`. The textures of Test Drive: Eve of Destruction have no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.res` archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_RES_0TSR_3_TEX_IGM`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_0TSR_3_TEX_IGM.java)
- [Game Extractor, `Viewer_RES_0TSR_4_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_0TSR_4_TEX.java): Test Drive: Eve of Destruction

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `!IGM` |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | number of sizes |
| 16 | 1 | kind: 0 for 4 bits, 1 for 8 bits, 2 for 16 bits |
| 17 | 11 | not known |
| 28 | 4 | place of the palette, less 4; 0 without a palette |
| 32 | 4 | place of the pixels, less 4 |

The reader always takes 256 colours of 4 bytes: opacity, red, green, blue. Pixels with 4 or 8 bits are in the order of the PlayStation 2's graphics memory ("swizzled"). A 16-bit pixel has blue in bits 0 to 4, green in 5 to 9 and red in 10 to 14.

**Test Drive: Eve of Destruction.** The file starts with the width, so everything stands 4 bytes earlier. The places are then the real ones, counted from the start of the file. The palette is at 128.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/NASCAR:_Dirt_to_Daytona>
- [`Viewer_RES_0TSR_3_TEX_IGM`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_0TSR_3_TEX_IGM.java)
- [Game Extractor, `Viewer_RES_0TSR_4_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_0TSR_4_TEX.java)
