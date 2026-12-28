---
id: saga-spa
name: "Saga SPA texture"
also_known_as: []
kinds: ["texture"]
extensions: ["spa"]
mime_types: []
platforms: ["Windows"]
developers: ["Silverlode Interactive"]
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

# Saga SPA texture

Textures of the game Saga, with compressed blocks as graphics cards use them. The picture can be smaller than the size it is stretched to in the game.

## How to recognise it

The file starts with the letters `Sp`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_SPA_SP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPA_SP.java): the header and the two kinds of blocks

## Samples

None recorded yet.

## Original software

- [SAGA](https://playsaga.com/downloads.php) (2008, Windows, free): the maker's site still has the whole client as one [installer](https://www.playsaga.com/sagainstaller.exe) of 534 MB, last changed in May 2016
- [SAGA on Steam](https://store.steampowered.com/app/376140/SAGA/) (Silverlode Interactive and Wasatch Games, free)

Game Extractor says only "Saga". This online game by Silverlode Interactive is probably the one, but no source ties the two. It was not opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT blocks

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `Sp` |
| 2 | 2 | 3, meaning not known |
| 4 | 2 | 1, meaning not known |
| 6 | 2 | meaning not known |
| 8 | 4 | 8, meaning not known |
| 12 | 4 | 0 |
| 16 | 2 | kind of blocks: 3 is DXT1, 5 is DXT3 |
| 18 | 2 | −1 |
| 20 | 2 | width after stretching |
| 22 | 2 | height after stretching |
| 24 | 4 | 0 |
| 28 | 4 | meaning not known |
| 32 | 2 | 8, meaning not known |
| 34 | 2 | 1, meaning not known |
| 36 | 2 | width |
| 38 | 2 | height |
| 40 | 4 | 0 |
| 44 | 4 | number of bytes of the pixels |
| 48 | | DXT blocks |

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_SPA_SP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPA_SP.java)
- <https://en.wikipedia.org/wiki/Saga_(2008_video_game)>: maker of the game
