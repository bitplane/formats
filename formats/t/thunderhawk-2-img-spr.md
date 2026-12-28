---
id: thunderhawk-2-img-spr
name: "Firestorm: Thunderhawk 2 IMG and SPR pictures"
also_known_as: []
kinds: ["raster", "texture", "game graphics, sprite or bitmap font", "animation"]
extensions: ["img", "spr"]
mime_types: []
platforms: ["DOS"]
developers: ["Core Design"]
first_released: "<=1995"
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

# Firestorm: Thunderhawk 2 IMG and SPR pictures

Textures (`.img`) and sprites (`.spr`) of the PC version of the game Firestorm: Thunderhawk 2, kept in its `.wad` archives. Both have 8-bit pixels.

## How to recognise it

Neither kind has a signature. An IMG file starts with a kind number in 4 bytes, such as 7, 13 or 15, then the width and the height in 2 bytes each. An SPR file starts with three numbers of 4 bytes: the number of frames, the width and the height.

## Versions and variants

| File | Palette |
|---|---|
| IMG of kind 7 or 15 | in the file |
| IMG of kind 13 | in another file |
| SPR | in another file |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows both kinds; without a palette it shows shades of grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_WAD_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_IMG.java): textures
- [Game Extractor, `Viewer_WAD_SPR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_SPR.java): sprites

## Samples

None recorded yet.

## Original software

- [Thunderstrike 2](https://archive.org/details/msdos_Thunderstrike_2_1995): 1995, the American name of the game, for DOS

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Nothing is packed, and the top row comes first.

**IMG:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | kind |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | 0 |
| 12 | 512 | only kinds 7 and 15: palette of 256 colours, 2 bytes each |
| then | width × height | one byte per pixel |

A colour of the palette has blue in bits 0 to 4, green in 5 to 9, red in 10 to 14, and bit 15 for the opacity.

**SPR:** the number of frames, the width and the height, 4 bytes each. The frames follow from offset 12, one after the other, each with one byte per pixel. All frames have the same size.

## Open questions and notes

- A search of public code found no other reader.
- What sets kind 7 apart from kind 15 isn't known.

## Sources

- [Game Extractor, `Viewer_WAD_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_IMG.java)
- [Game Extractor, `Viewer_WAD_SPR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_SPR.java)
- Date and maker: <https://en.wikipedia.org/wiki/Firestorm:_Thunderhawk_2>
