---
id: hot-farm-africa-gfx
name: "Hot Farm Africa GFX texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["gfx"]
mime_types: []
platforms: ["Windows"]
developers: ["Rocket Games"]
first_released: "<=2012"
date_basis: "sourced limit: the release of the game, 1 April 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation", "original software"]
---

# Hot Farm Africa GFX texture

Textures of the game Hot Farm Africa, kept in its `.pak` archives. There are three kinds with different headers.

## How to recognise it

The file starts with the letters `GFX`. The number after them, 2 bytes, is 0, 512 or 768.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PAK_PAK_10_GFX_GFX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_PAK_10_GFX_GFX.java): the three headers

## Samples

None recorded yet.

## Original software

Not found. The game was published by Big Fish Games. It is not on archive.org or at Steam, and no page of the publisher was found (on 28 December 2026).

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT5 blocks

## Technical specification

Numbers have the low byte first. Offsets that aren't listed are not known.

| | Kind 0 | Kind 512 | Kind 768 |
|---|---|---|---|
| Width, 4 bytes | at 6 | at 6 | at 5 |
| Height, 4 bytes | at 10 | at 10 | at 9 |
| Kind of pixels | at 15, 1 byte | at 19, 2 bytes | at 17, 2 bytes |
| Number of smaller levels | at 16, 2 bytes | at 21, 1 byte | at 19, 1 byte |
| Pixels | from 18 | from 22 | from 20 |

| Pixels | Meaning |
|---|---|
| 1 | 4 bytes: blue, green, red, opacity |
| 6, 7, 9 | 8 bits; shown as grey, a palette wasn't found |
| 10 | DXT5 |
| 12 | 16 bits, 4 for each channel; the order is a guess by the reader's author |

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date, maker: [Hot Farm Africa at Gamepressure](https://www.gamepressure.com/games/hot-farm-africa/z0337c)
- [Game Extractor, `Viewer_PAK_PAK_10_GFX_GFX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_PAK_10_GFX_GFX.java)
