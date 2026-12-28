---
id: x-motor-racing-trc
name: "X Motor Racing texture pack"
also_known_as: ["TexturePack4", "TexturePackDDS2"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["trc", "pnt", "shd"]
mime_types: []
platforms: ["Windows"]
developers: ["Exotypos"]
first_released: "<=2013"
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

# X Motor Racing texture pack

Several textures in one file, from the racing game X Motor Racing. One kind holds plain pixels, the other complete [DDS](../d/directdraw-surface.md) files.

## How to recognise it

The file starts with `TexturePack4` or `TexturePackDDS2`, ended by a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_TRC_TEXTUREPACK4_TGA`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TRC_TEXTUREPACK4_TGA.java) and [`Plugin_TRC_TEXTUREPACK4`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TRC_TEXTUREPACK4.java)

## Samples

None recorded yet.

## Original software

- [X Motor Racing, demo 1.48](https://xmotorracing.com/download.html): the maker's page for downloads, for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. After the name of the format come 8 zero bytes and the number of textures (4 bytes). Each texture has a name with its length (2 bytes, with the zero at its end) in front.

**`TexturePack4`,** after the name: 6 unknown bytes, the bits per pixel, the width and the height (2 bytes each), and the place of the pixels (4). The pixels have 24 bits (red, green, blue), 32 bits (red, green, blue, opacity) or 8 bits with a palette of 256 colours of 4 bytes in front.

**`TexturePackDDS2`,** after the name: 8 unknown bytes, the two sides (2 bytes each), the place and the length of the DDS file (4 each), and 11 zero bytes.

In the first kind the bottom row comes first.

## Open questions and notes

- For 8 bits the reader turns the opacity round: 0 is solid.
- This rests on one reader.

## Sources

- [`Viewer_TRC_TEXTUREPACK4_TGA`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TRC_TEXTUREPACK4_TGA.java)
- [`Plugin_TRC_TEXTUREPACK4`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TRC_TEXTUREPACK4.java)
- Date and maker: <https://en.wikipedia.org/wiki/X_Motor_Racing>
