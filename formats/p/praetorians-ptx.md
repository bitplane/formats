---
id: praetorians-ptx
name: "Praetorians PTX texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["ptx"]
mime_types: []
platforms: ["Windows"]
developers: []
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
needs: ["date", "samples", "documentation", "original software"]
---

# Praetorians PTX texture

Textures of the game Praetorians: plain pixels with 24 or 32 bits after a short header.

## How to recognise it

No signature. The first number, 2 bytes, is 7, and the number at offset 14 is 24 or 32.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PAK_60_PTX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_60_PTX.java): the whole layout

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PopCap PTX texture](../p/popcap-ptx.md), [Crash Time 2 PTX texture](../c/crash-time-2-ptx.md), [V.Flash PTX](../v/v-flash-ptx.md): other formats with this ending

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | not known, 7 |
| 2 | 4 | not known |
| 6 | 4 | width |
| 10 | 4 | height |
| 14 | 4 | bits per pixel: 24 or 32 |
| 18 | | pixels, top row first: blue, green, red, and with 32 bits the opacity |

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_PAK_60_PTX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_60_PTX.java)
