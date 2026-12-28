---
id: nexus-the-jupiter-incident-tex
name: "Nexus: The Jupiter Incident TEX texture"
also_known_as: ["TEX1999C"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Mithis Games"]
first_released: "<=2004"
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

# Nexus: The Jupiter Incident TEX texture

Textures of the game Nexus: The Jupiter Incident. The header has a field for each of four kinds of pixels, and the reader takes the first one that is filled in.

## How to recognise it

The file starts with `TEX1999C` and the bytes `0D 0A 1A`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_TEX_TEX1999C`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_TEX1999C.java)

## Samples

None recorded yet.

## Original software

- [Nexus: The Jupiter Incident, demo](https://archive.org/details/NexusMP), Windows, 2005
- [Nexus - The Jupiter Incident](https://store.steampowered.com/app/6420), Windows, at Steam

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 11 | `TEX1999C`, `0D 0A 1A` |
| 11 | 2 | width |
| 13 | 2 | height |
| 15 | 15 | 0 |
| 30 | 4 | place of the pixels if they are blue, green, red and an unused byte, else 0 |
| 34 | 1 | 0 |
| 35 | 4 | the same for blue, green, red, opacity |
| 39 | 6 | perhaps the number of pictures (4 bytes), then 0 |
| 45 | 4 | the same for DXT1 |
| 49 | 6 | as at 39 |
| 55 | 4 | the same for DXT3 |
| 59 | 44 | as at 39, then 0 |

The place is usually 103, the length of the header. There the width and the height come again, 2 bytes each, and then the pixels. A row in the file is filled up to a multiple of 32 pixels.

## Open questions and notes

- This rests on one reader.

## Sources

- Maker: [the game at Steam](https://store.steampowered.com/app/6420)
- Date: <https://en.wikipedia.org/wiki/Nexus:_The_Jupiter_Incident>
- [`Viewer_TEX_TEX1999C`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_TEX1999C.java)
